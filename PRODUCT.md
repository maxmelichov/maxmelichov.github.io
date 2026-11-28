# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS (user's choice). One page, no build step, deployed by GitHub Pages from the repo `maxmelichov/maxmelichov.github.io`.

## Users

Three audiences, all confirmed by the user ("all"):
- Hiring managers and recruiters evaluating a voice/speech AI engineer.
- Developers and researchers who use or contribute to his open-source Hebrew and multilingual speech tools.
- Companies who might hire him for voice-AI work.

All three arrive mostly from LinkedIn, GitHub or Hugging Face links and decide in under a minute whether the work is real.

## Product Purpose

The personal site of Maxim Melichov, a Voice AI engineer in Israel. It shows the shipped work (models, papers, tools, competition results) and makes it easy to hear it, try it, read it and contact him. Success: a visitor hears a real sample, opens a repo or paper, or reaches out.

## Positioning

He builds the Hebrew speech stack end to end, from text to phonemes to audio codec to voice, and publishes it openly: BlueTTS (multilingual ONNX TTS), BlueCodec, ReNikud / RenikudPlus (Hebrew G2P, first-author paper), Phonikud (Interspeech 2026, second author), polyg2p (Rust G2P, 21 languages), audioforge (streaming voice-agent front end). Few people can truthfully claim the whole Hebrew pipeline.

## Operating Context

Visitors come from a LinkedIn profile, a GitHub README or a Hugging Face model card. Many are on phones. Recruiters skim; engineers click through to code and benchmarks.

## Capabilities and Constraints

- English only.
- No user-supplied photo or audio. Audio samples on the site are generated locally with the public BlueTTS BlueV3 ONNX model and the voices it ships.
- No CMS, no analytics, no tracking.

## Brand Commitments

- No "LLM slop" (user's words): no buzzword copy, no invented claims, no generic AI-template look. Plain, specific sentences.
- Real names: BlueTTS, BlueCodec, ReNikud, RenikudPlus, Phonikud, polyg2p, audioforge, MamboTTS.

## Evidence on Hand

- GitHub: github.com/maxmelichov. BlueTTS has 218 stars; BlueTTS site bluetts.com; live demo huggingface.co/spaces/notmax123/BlueV3; models on huggingface.co/notmax123.
- BlueCodec benchmark table (PESQ 3.57, STOI 0.980 at 44.1 kHz, 24-channel continuous latent) in its README.
- RenikudPlus: 86.2% overall word accuracy on its benchmark; 93.3% on 126k words of unseen podcast speech (README).
- polyg2p: beats espeak-ng in 17 of 21 languages measured, 35-65x faster (README).
- BlueTTS 1500x real time on an RTX 3090 (LinkedIn): older model, not BlueV3; do not use (owner, 2026-11-28).
- BlueTTS speed on Apple M5: 50x real time (owner, 2026-11-28; owner asked to drop "about").
- Phonikud paper: arXiv 2506.12311, accepted at Interspeech 2026, second author.
- ReNikud paper: arXiv 2606.20179 (Maxim Melichov, Yakov Kolani, Morris Alper), accepted at IEEE SLT 2026 (user confirmed 2026-11-28; also his LinkedIn post of 2026-09-09).
- Experience: Voicenter (Voice AI Engineer, Jul 2026-now), Voicy (freelance, Feb-Mar 2026), RainGuard AI (AI Engineer, Nov 2023-Dec 2025, voice-authenticity detector, on-device Android inference, Employee of the Year 2024), Gaia (NLP Engineer), HIT (Research Assistant).
- Honors: RoboShaul deepfake competition 1st place (2023), BirdCLEF+ 2025 38th of 2,025, RSNA 2024 103rd of 1,874.
- Education: M.Sc. Data Science & ML, Reichman University (expected 2027); B.Sc. Computer Science, Holon Institute of Technology (2023).
- Sources checked 2026-11-28 for site copy: BlueTTS languages, voice cloning (ref_wav) and streaming from the BlueTTS README; 15 voices from the BlueV3-onnx voices folder and the MamboTTS README; RenikudPlus "trained without benchmark-derived data" and 93.3% from its README; audioforge 80 ms VAD from its README; ReNikud arXiv 2606.20179 and Phonikud arXiv 2506.12311 (authors Kolani, Melichov, Calev, Alper) from the arXiv API; Gaia ~95% NER accuracy, Voicy under 1.5 s response, RoboShaul (Kan News, mentor Shaul Amsterdamski) and all job/education dates from his LinkedIn export (Positions.csv, Honors.csv, Education.csv); github.com/sponsors/maxmelichov returns 200.
- Benchmark numbers re-verified 2026-11-28 against the READMEs (gh api repos/maxmelichov/<repo>/readme) for the site's bar charts:
  - RenikudPlus overall word accuracy on its benchmark: RenikudPlus 86.2, Gemini 84.6, ReNikud 78.2, Phonikud 66.4.
  - BlueCodec STOI (of 12 systems in the README): Blue codec 0.980, DAC 44.1 kHz 0.975, EnCodec 24 kHz 0.943, SNAC 32 kHz 0.932, Mimi 24 kHz 0.923; DAC leads PESQ 3.91 vs Blue 3.57; README states Blue is a continuous latent for flow-matching TTS, not a low-bitrate codec.
  - polyg2p vs espeak-ng word accuracy (20,000 most frequent Wiktionary words): Italian 98.6 (99.7 with the optional lexicon pack) vs 87.1, Greek 99.3 vs 81.0, Russian 98.9 vs 62.4. README wording: beats espeak-ng in 17 languages, ties in Turkish and Finnish (19 measured on this scale); 35 to 65x faster for most.
- Paper one-liners on the site paraphrase the arXiv abstracts of 2606.20179 (weak audio supervision via phoneme ASR pseudo-labels, per-character IPA, beats prior methods on existing benchmarks and the new MILIM benchmark) and 2506.12311 (Phonikud fully specified IPA incl. stress, ILSpeech corpus, first Hebrew G2P benchmark, small local TTS approaches large proprietary systems).
- Absent, must not be fabricated: testimonials, client logos, employer metrics not stated above, a photo.

## Product Principles

1. Let the work speak: hearing a sample beats reading an adjective.
2. Every claim links to its source: a repo, a paper, a benchmark.
3. Specific over impressive: numbers and names, never superlatives.
4. Fast and readable on a phone.

## Accessibility & Inclusion

WCAG 2.2 AA. Audio players must be keyboard-operable and labelled; Hebrew sample text is marked `lang="he" dir="rtl"`.
