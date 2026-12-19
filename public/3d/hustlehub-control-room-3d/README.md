# HustleHub Control Room — 3D editabil + poze tur 360

- `hustlehub-control-room-3d.html` — editorul 3D complet (three.js + texturi base64 încorporat); deschide în Chrome. Butoane: De sus (plan), 3D, Ca în poza reală, Salvează HTML. Click stânga/mijloc = rotire, dreapta = pan, scroll = zoom. Trage de bilele portocalii/albe pentru pereți; click pe mobilă = mută/rotește/dimensiuni. Grup `lounge` = 2 fotolii + noptiera goală din mijloc se mută împreună.
- `poze_tur_360/` — setul final de 4 poze photorealistice generate în Flow (Nano Banana 3, 4:3, 2K) din poza reală + ghidurile 3D `refs/tour_N/E/S/W.jpg`:
  - `01_N_desk.jpg` — din centru spre peretele cu biroul (monitor DAW, boxe, PC RGB, ferestre cu rulouri, AC, cloud-uri)
  - `02_E_booth.jpg` — spre peretele cabinei (fereastra cabinei cu microfon, ușa de sticlă cu mâner crom, spumă piramidală + șipci, scaun cantilever, pasaj ieșire)
  - `03_S_lounge.jpg` — spre lounge (3 panouri amber, 2 fotolii + noptieră goală, canapea, lavă lamp mov, ușa neagră de intrare vizibilă și luminată pe stânga)
  - `04_W_sofa.jpg` — spre peretele cu canapeaua (4 panouri amber + șipci, bandă tencuială + soclu lemn, lavă lamp mov + difuzor, mini-frigider negru)
- `refs/` — poza reală (`real_control_warm.jpg`), renderul 3D curat 4:3 (`render_3d_photo.jpg`) + ghidurile 3D pentru fiecare direcție (`tour_N/E/S/W.jpg`).
- `textures/` — texturi extrase din pozele reale (carpet, foam, slats, oak, sofa, armchair, leather, pyramid, blind, plaster).
- `PROMPT_SHELF_AIRBNB.md` — prompturile pentru poze Airbnb în Google Flow.

Geometrie ronde (rbox bevel 4 segmente, sfere 32×22, cilindri 24+ segmente, shadow map 4096) — nu low-poly.
