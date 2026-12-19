# HustleHub Control Room — 3D editabil

- `hustlehub-control-room-3d.html` — editorul 3D complet (three.js + texturi base64 încorporat); deschide în Chrome. Butoane: De sus (plan), 3D, Ca în poza reală, Salvează HTML. Click stânga/mijloc = rotire, dreapta = pan, scroll = zoom. Trage de bilele portocalii/albe pentru pereți; click pe mobilă = mută/rotește/dimensiuni.
- `textures/` — texturi extrase din pozele reale (carpet, foam, slats, oak, sofa, armchair, leather, pyramid, blind, plaster).
- `refs/` — poza reală (`real_control_warm.jpg`) + renderul 3D curat 4:3 (`render_3d_photo.jpg`).
- `PROMPT_SHELF_AIRBNB.md` — prompturile pentru poze Airbnb în Google Flow.

Geometrie ronde (rbox bevel 4 segmente, sfere 32×22, cilindri 24+ segmente, shadow map 4096) — nu low-poly.
