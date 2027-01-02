# Video Generation Skill

A reusable skill for planning, generating, editing and quality checking short-form video, built from production work on Strata UGC, reels and explainers in December 2026 and January 2027.

It covers the decision most video work gets wrong first: generated video for people and atmosphere, code-first production for exact text and numbers, and a hybrid when both are needed. It also covers locked characters, exact dialogue, hard-to-pronounce domains, brand captions, transcription QC, honest failure handling and collaborator handoffs.

## Layout

- `SKILL.md` holds the method an agent follows.
- `skill.yaml` holds the skill descriptor for Muse custom skills.
- `references/prompt-method.md` holds the six-part prompt structure and worked prompt shape.
- `references/brand-profile-example.md` holds one worked brand profile, Strata, as an example to replace per brand.
- `references/tools.md` holds verified local tools and environment gotchas.
- `templates/brief.md` is the one-sheet brief for a new piece.
- `templates/case-card.md` is the experiment record written after every generation.
- `templates/queue.md` is the queue and handoff ledger shape.
- `scripts/video_qc.py` runs mechanical QC with ffprobe and ffmpeg frame extraction.
- `examples/` holds sanitized case cards from real production.

## Use

Copy the folder into a Muse custom skills directory, or point an agent at `SKILL.md` and follow it as a playbook. The method is tool agnostic. Generation, transcription and editing tools are named as verified examples, not requirements.

## Status

Method verified in production across 30 second generated takes, hybrid screen builds and code-first dashboard video. Known limits are stated in the skill: no prompt guarantees face lock or domain pronunciation, synthetic voice is not publish-ready audio, and generation access can be blocked by weekly limits or region restrictions.

## Licence

To be chosen by the repository owner before publishing.
