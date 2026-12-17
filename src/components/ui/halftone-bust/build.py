import numpy as np
BG0 = np.array([238., 240., 244.])
from PIL import Image
z = np.load('grid2.npz')
gx, gy, ink, col, bad, green = z['gx'], z['gy'], z['ink'].copy(), z['col'].copy(), z['bad'].copy(), z['green']
nr, nc = ink.shape
X = gx[None, :].repeat(nr, 0); Y = gy[:, None].repeat(nc, 1)
# non-bust page elements
foreign = np.zeros_like(bad)
foreign |= (X < 300) & (Y < 980)                    # back button / logo corner
foreign |= (X < 400) & (Y > 1030) & (Y < 1060)       # "act"
foreign |= (X < 400) & (Y > 1155) & (Y < 1205)       # paragraph text
foreign |= (X > 690) & (X < 745) & (Y > 1090) & (Y < 1130)  # cursor near card
foreign |= (Y > 1424)
member = (~bad) & (~foreign) & (ink > 2.5) & (green > 3.5)
# keep only cells connected to the bust core (drops stray UI bits)
core = member & (X > 500) & (X < 760) & (Y > 960) & (Y < 1150)
keep = core.copy()
for _ in range(200):
    k2 = keep.copy()
    k2[1:] |= keep[:-1]; k2[:-1] |= keep[1:]; k2[:, 1:] |= keep[:, :-1]; k2[:, :-1] |= keep[:, 1:]
    k2 = k2 & member
    if (k2 == keep).all(): break
    keep = k2
member = keep
# occluded cells that lie inside the bust: unknown
unknown = bad & ~foreign & (Y < 1424)
# left occluded region beyond the visible part: extend the row-73/74 values upward
for j in range(66, 73):
    for i in range(nc):
        if unknown[j, i] and gx[i] < 305:
            unknown[j, i] = False
            src = [k for k in (73, 74) if member[k, i]]
            if src:
                ink[j, i] = np.mean([ink[k, i] for k in src]); col[j, i] = np.mean([col[k, i] for k in src], 0)
                member[j, i] = True
# fill: harmonic interpolation (Laplace) over unknown cells, using known neighbours
val_ink = np.where(member, ink, 0.0)
val_col = np.where(member[..., None], col, np.array([238., 240., 244.]))
known = ~unknown
def laplace(v, unknown, iters=3000):
    v = v.copy()
    for _ in range(iters):
        s = np.zeros_like(v); n = np.zeros_like(v)
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            sh = np.roll(v, (dy, dx), axis=(0, 1))
            m = np.ones(v.shape[:2], bool)
            if dy == 1: m[0] = False
            if dy == -1: m[-1] = False
            if dx == 1: m[:, 0] = False
            if dx == -1: m[:, -1] = False
            if v.ndim == 3: m = m[..., None]
            s += sh * m; n += m
        nv = s / n
        v = np.where(unknown[..., None] if v.ndim == 3 else unknown, nv, v)
    return v
# initial guess
val_ink[unknown] = 0
fi = laplace(val_ink, unknown)
fc = laplace(val_col, unknown)
# membership of filled cells: ink above threshold
# vertical interpolation: unknown cells usually sit between visible rows above/below
def vertical(v):
    out = np.zeros_like(v); ok = np.zeros(unknown.shape, bool)
    for j in range(nr):
        for i in range(nc):
            if not unknown[j, i]: continue
            ja = j - 1
            while ja >= 0 and unknown[ja, i]: ja -= 1
            jb = j + 1
            while jb < nr and unknown[jb, i]: jb += 1
            if ja < 0 or jb >= nr: continue
            t = (j - ja) / (jb - ja)
            va = v[ja, i] if (member[ja, i] or True) else 0
            vb = v[jb, i]
            out[j, i] = va * (1 - t) + vb * t; ok[j, i] = True
    return out, ok
vi, ok = vertical(val_ink)
fi = np.where(ok, vi, fi)
for arr_src, arr_dst in ((ink, None),):
    pass
vc = np.zeros_like(col)
for k in range(3):
    vk, _ = vertical(col[..., k]); vc[..., k] = vk
fc = np.where(ok[..., None], vc, fc)
filled = unknown & (fi > 2.5)
ink_out = np.where(unknown, fi, np.where(member, ink, 0.0))
col_out = np.where(unknown[..., None], fc, col)
present = member | filled
c = np.load('core.npz')
core = c['core']; corecol = c['corecol']
# filled cells: interpolate core darkness and core colour too
cu = unknown.copy()
core_out = laplace(np.where(member, core, 0.0), cu)
cc_out = laplace(np.where(member[..., None], corecol, BG0), cu)
vcore, okc = vertical(np.where(member, core, 0.0))
core_out = np.where(okc, vcore, core_out)
core_out = np.where(cu, core_out, core); vcc = np.zeros_like(corecol)
for k in range(3):
    vk, _ = vertical(corecol[..., k]); vcc[..., k] = vk
cc_out = np.where(okc[..., None], vcc, cc_out)
cc_out = np.where(cu[..., None], cc_out, corecol)
# bottom row (partially cut by the page edge): use the row above
core_out[75] = core[74]; cc_out[75] = corecol[74]; ink_out[75] = np.where(member[74], ink[74], ink_out[75])
present[75] = member[74] | (present[75] & member[75])
np.savez('filled.npz', core=core_out, corecol=cc_out, gx=gx, gy=gy, ink=ink_out, col=col_out, present=present, unknown=unknown, member=member)
print('member', member.sum(), 'filled', filled.sum())
