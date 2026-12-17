# Halftone bust – dot-sampled redraw

Every dot of the bust was sampled from Brike's reference screenshot on its own
horizontal dot grid (pitch 6.863 px horizontally, 6.872 px vertically): ink (brightness),
core colour and dot size. Page elements that cover the bust (email bar + Send Request
button, "Trusted by" pill, and a partly cut last row at the page edge) were filled by
interpolating vertically between the visible rows above and below. Non-bust UI
(back button, paragraph text) was removed.

Files
- `sample.py` / `sample2.py` – grid definition and per-dot sampling of the screenshot
  (`/workspace/stackside-recreation/ref/screenshot.png`).
- `bottom_row.py` – re-samples the last dot row, which is partly cut by the page edge.
- `grid2.npz`, `core.npz` – sampled dot data (so the redraw runs without the screenshot).
- `build.py` – separates bust dots from UI, fills covered dots -> `filled.npz`.
- `redraw.py` – redraws the sampled dots as soft rounded squares at 3x.
  Writes `bust_hires.png` (#EEF0F4 background), `bust_transparent.png`, `bust_native.png`.

Run: `python3 build.py && python3 redraw.py`  (Python, numpy, Pillow)
