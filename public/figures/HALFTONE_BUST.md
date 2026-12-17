# Halftone bust (Services hero)

Sampled StackSide-style bust redrawn live in the browser.

## Source

Python pipeline from the uploaded package (kept under `src/components/ui/halftone-bust/`):

- `build.py` — separates bust dots from UI, fills covered cells → `filled.npz`
- `redraw.py` — redraws soft rounded-square dots (ink → size, core colour → fill)

## Runtime

- `halftone-bust.bin` — compact export of present dots (`HTBT` magic)
- `HalftoneBust` React component — ports `redraw.py`’s `dot_coverage` + soft rounded squares onto a canvas
