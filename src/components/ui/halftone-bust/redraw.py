"""Redraw the sampled halftone bust as clean soft rounded dots at SCALE x."""
import numpy as np, json, sys
from PIL import Image
f = np.load(sys.argv[1] if len(sys.argv) > 1 else 'filled.npz')
gx, gy, ink, present = f['gx'], f['gy'], f['ink'], f['present']
col = f['corecol']; core = f['core']
PX, PY = 6.8626, 6.8722
CX0, CY0, CW, CH = 280, 910, 670, 512
SCALE = 3
SS = 3                      # supersampling for soft edges
BG = np.array([238., 240., 244.])   # #EEF0F4

def dot_coverage(ink_v):
    """Side length (native px) of the rounded square for a dot of given ink."""
    t = np.clip(ink_v / 190.0, 0, 1)
    return 2.4 + 2.15 * t ** 0.6       # faint .. dark

def render(scale=SCALE, transparent=False):
    W, H = CW * scale, CH * scale
    acc_a = np.zeros((H * SS, W * SS), np.float32)
    acc_c = np.zeros((H * SS, W * SS, 3), np.float32)
    yy, xx = np.mgrid[0:H * SS, 0:W * SS]
    px = (xx + 0.5) / SS / scale + CX0
    py = (yy + 0.5) / SS / scale + CY0
    nr, nc = ink.shape
    for j in range(nr):
        for i in range(nc):
            if not present[j, i] or ink[j, i] <= 1.0:
                continue
            cx, cy = gx[i], gy[j]
            if cx < CX0 - 6 or cx > CX0 + CW + 6 or cy < CY0 - 6 or cy > CY0 + CH + 6:
                continue
            side = dot_coverage(ink[j, i]); r = 0.42 * side   # corner radius
            x0 = int(max(0, ((cx - 4 - CX0) * scale) * SS)); x1 = int(min(W * SS, ((cx + 4 - CX0) * scale) * SS + 1))
            y0 = int(max(0, ((cy - 4 - CY0) * scale) * SS)); y1 = int(min(H * SS, ((cy + 4 - CY0) * scale) * SS + 1))
            if x1 <= x0 or y1 <= y0: continue
            dx = np.abs(px[y0:y1, x0:x1] - cx) - (side / 2 - r)
            dy = np.abs(py[y0:y1, x0:x1] - cy) - (side / 2 - r)
            d = np.sqrt(np.clip(dx, 0, None) ** 2 + np.clip(dy, 0, None) ** 2) + np.minimum(np.maximum(dx, dy), 0) - r
            # soft edge ~1.2 native px wide (reference dots are softly blurred)
            a = np.clip(0.5 - d / 1.6, 0, 1)
            # faint dots are also lighter in opacity
            a = a * np.clip(0.5 + 0.5 * core[j, i] / 300.0, 0.5, 1)
            sub_a = acc_a[y0:y1, x0:x1]
            new = a > sub_a
            acc_c[y0:y1, x0:x1][new] = col[j, i]
            sub_a[new] = a[new]
    from PIL import ImageFilter
    A = acc_a.reshape(H, SS, W, SS).mean((1, 3))
    C = acc_c.reshape(H, SS, W, SS, 3).mean((1, 3))
    # where partially covered, colour is average over covered samples; fix by weighting
    Cw = (acc_c * acc_a[..., None]).reshape(H, SS, W, SS, 3).mean((1, 3))
    C = Cw / np.maximum(A[..., None], 1e-6)
    if transparent:
        out = np.dstack([C, A * 255]).clip(0, 255).astype(np.uint8)
        img = Image.fromarray(out, 'RGBA')
        return img.filter(ImageFilter.GaussianBlur(0.45 * scale / 3))
    img = BG * (1 - A[..., None]) + C * A[..., None]
    img = Image.fromarray(img.clip(0, 255).astype(np.uint8), 'RGB')
    return img.filter(ImageFilter.GaussianBlur(0.45 * scale / 3))

if __name__ == '__main__':
    render(3, False).save('bust_hires.png')
    render(3, True).save('bust_transparent.png')
    render(1, False).save('bust_native.png')
