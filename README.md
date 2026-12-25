# SBI Life | Protection Compass

**Concept Prototype — SBI Life IdeationX 3.0**  
**Team:** Prompt!Please · Delhi Technological University  
**Core Theme:** From Policy Purchase to Actual Protection.

> **Disclaimer:** This is a concept prototype created for academic/competition demonstration. It is not an official SBI Life service. All customer scenarios, fictional policy rates, QR passes, and permissioned blockchain records are synthetic simulations. Industry figures reflect the IRDAI Annual Report FY2024–25 and SBI Life Integrated Annual Report FY2024–25.

## Features
1. **Overview, Industry Landscape & Three Behavioural Paradoxes** — Opening *नमस्ते* reveal, FY2024–25 market metrics, and interactive diagnostics for *Mortality Distance Discount*, *Protection Blindness*, and *The Beneficiary Paradox*.
2. **Life Balance Sheet** — Institutional 58/42 split financial statement across three scenarios (*Ramesh 21*, *Ramesh 35*, *Priya 42*), dynamic PV assumptions, Times New Roman expandable formulas, interactive 10×10 waffle chart, and *Simulate Additional Cover*.
3. **Policy X-Ray & Policy Compass** — Masked historical PMJJBY certificate plus two fictional term examples, animated scanning beam, colour-coded semantic highlights, plain-language English/Hindi explanations, and active coverage monitoring.
4. **The Second Signature & Beneficiary Portal** — Animated SVG Venn diagram, digital canvas signature pad, Web Crypto SHA-256 simulated permissioned ledger with revoke/reissue, downloadable watermarked certificate, real scannable opaque QR pass, and cross-device mobile Beneficiary Portal (`?view=beneficiary&ref=DEMO-NFT-000128`).
5. **Business Impact Dashboard** — Interactive renewal premium sensitivity calculator (`₹100 Cr × 1 pp = ₹1 Cr`), scenario presets, Recharts sensitivity visualization, and six KPI drivers.
6. **Two-Minute Cinematic Story Mode** — Dedicated `/story` and `/story?mode=record` routes driven by a single deterministic 120-second `requestAnimationFrame` clock with scrubber, keyboard shortcuts, fullscreen, hide controls, 3-second pre-roll countdown in record mode, and browser MediaRecorder screen capture export.

## Local Setup
```bash
npm install
npm run dev
```

## Recording & Export (1920 × 1080, 120s)
- Open `/story` for presenter-controlled playback (Space = play/pause, Left/Right = prev/next scene, R = restart, H = hide controls).
- Open `/story?mode=record` for a clean 16:9 composition with hidden chrome, 5% safe margins, hidden cursor during playback, and an automatic 3-second countdown excluded from the 120-second runtime.
- Click **Export Demo** inside Story Mode to record directly via the browser's `MediaRecorder` / `getDisplayMedia` prompt (outputs `.webm`), or record via FFmpeg/Playwright headless capture against `http://localhost:3000/story?mode=record` to transcode to H.264 MP4 (`1920×1080`, `30 fps`, `120 s`):
```bash
ffmpeg -i SBI-Life-Protection-Compass-Story.webm -c:v libx264 -r 30 -t 120 -pix_fmt yuv420p SBI-Life-Protection-Compass-1080p.mp4
```

## Deployment (Vercel)
Includes `vercel.json` SPA rewrites so `/story` and `/beneficiary` resolve cleanly on refresh. Run `npm run build` to produce the static `dist/` bundle.
