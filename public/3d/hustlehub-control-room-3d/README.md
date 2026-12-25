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

## Tur 360° Realist (Pannellum)
- Pagina live: `/tur-360` (`src/pages/tur-360.astro`) — singurul tur 360 activ (cel vechi cu panourile `pano360-control/lounge/vocal.webp` a fost șters; `/tur-360-realist` face 301 către `/tur-360`). Panoramă echirectangulară 360°×180° reală, generată în Flow (Nano Banana 3) din randarea 360° a modelului 3D (`refs/pano360_control_3d.jpg`, echirect 2:1 din CubeCamera 6 fețe) + pozele reale; fișier `pano360/control_room_realist_v2.webp` (2400×1200, 2:1), cu cabina vocală reală în fereastră (microfon negru + căști, coloane albe cu șipci, panou negru) și ușa de sticlă chihlimbar care reflectă izolația acustică neagră, fără microfon la intrare. Turul are acum și scena interioară **Cabină Vocală** (`pano360/vocal_booth_realist.webp?v=1`, 2400×1200, panoramă reală foto) — se intră cu hotspotul „Intră în Cabina Vocală” de pe peretele cabinei și se iese cu „Ieși în Control Room”.
- Pipeline: `AI BODYCAM/_render_360.html` (6 fețe cube 1024² → echirect 2048×1024) → `refs/pano360_control_3d.jpg` → Flow 21:9 / 4:3 cu ingredient 1 = 2×2 poze reale (`refs/room_ref_2x2.jpg`) + ingredient 2 = ghidul echirect 3D → crop 1px border + resize 2:1 → Pannellum (`/vendor/pannellum/2.5.6`).
- Link din `/tur-360` (buton portocaliu „Tur 360° Realist · Control Room”).
