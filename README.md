# Cadence — Transparent Piano Folio

An installable, offline-first Progressive Web App (PWA) for learning piano from *Adult Piano Adventures Book 1* and *Faber Piano Adventures Level 1*, engineered for the **Samsung Galaxy Z Fold8 Ultra** and **Casio CT-S1**.

## Highlights
- **Native Vector Sheet Music (VexFlow SVG)** — Zero PDF pinch-zooming; automatically reflows for unfolded 8" (`10:9`), Flex/Tabletop split mode, and cover screen (`21:9`).
- **Transparent Music-Stand UI** — Auto-fading chrome, Warm Ivory Paper & OLED Low-Glare Night Ink themes, and a whisper-quiet 3px peripheral feedback bar.
- **Acoustic Pitch Following & Context-Aware Rhythm Coach** — Custom `AudioWorklet` McLeod Pitch Method (MPM) + Goertzel harmonic-comb polyphonic chord verifier + percussive onset detection, plus optional Web MIDI (`Casio CT-S1` USB-C / Bluetooth LE MIDI).
- **Musical Practice Tools** — Wait & Learn (pitch-only), Flow & Rhythm Coach (pitch + timing), Pure Reading, offline acoustic piano synth with Teacher Duet playback, smart A–B phrase loops with Auto Tempo Ramp, and an on-demand keyboard hint that stays invisible until needed.

## Development
```bash
npm install
npm run dev      # local development server
npm run test     # curriculum integrity, ScoreFollower & DSP unit tests
npm run build    # production PWA build (dist/)
```