# Video Generation

## Decide the route first

- Choose generated video for live action, people, scenery, atmosphere and performance.

- Choose code-first production for exact text, numbers, dashboards, diagrams, checklists and mechanical structure.

- Choose a hybrid when a person performs beside exact screen content. Generate only the person and build the screen, text and graphics in the edit.

- Stop re-rolling prompts when the failure is exact text or numbers. Move that element into code.

- Write the pass line in one sentence before generating. Name what must land, such as exact dialogue, same face and wardrobe, readable CTA and no invented claims.

## Plan on one sheet

- Write the brief before any tool runs. Cover purpose, audience, duration, aspect ratio, scenes with timings, exact dialogue, on-screen text, camera, sound, materials and restrictions.

- Keep one idea and one call to action per short video.

- Fit dialogue to duration before generation. A 30 second take carries about 70 to 80 spoken words at a natural pace, less when the CTA needs room.

- Flag excluded wording, prices, counts and claims in the brief before generation. Confirm any number against its current source, because a supplied script can be stale.

- Use [templates/brief.md](templates/brief.md) for every new piece.

## Lock the character

- Give each person a locked character sheet covering age, face, hair, build, fixed wardrobe colour and setting.

- Reuse the character description verbatim in every prompt and segment. Paraphrasing it is the main cause of face and wardrobe drift.

- Add extra avatars only when the script has multiple people. Give each person a fixed wardrobe colour and keep one person per frame with jump cuts where possible.

- Keep two or three distinct people maximum in a 30 second piece. More risks blended faces and crushed dialogue.

- Write expression beats as physical actions, such as shoulders drop, lean back, sharp exhale, wide open-teeth smile and decisive nod. Abstract emotion words land weakly.

- Never animate a real person likeness without established identity and permission. A consistent invented avatar is not a testimonial, so label ad reads as ad reads and never present invented results as client proof.

## Write the generation prompt

- Use the six-part structure in [references/prompt-method.md](references/prompt-method.md) in order.

- State duration and aspect ratio first, then character, scene, timed beats, camera language, sound, reference scope and restrictions.

- Put exact dialogue in quotes in beat order. Say nothing may be added and name any word that must never be spoken.

- Ban baked-in text, captions, logos, readable screens and graphics in generated footage. Add all exact text in the edit.

- Ban morphing, deformation, skin smoothing, finger distortion, extra people, duplicate copies of the same person, unbriefed wardrobe changes and lighting shifts.

- For image-to-video, remember the generator moves the starting image. The starting image must already carry the wanted style, because the prompt cannot change it afterwards.

## Handle hard-to-pronounce names

- Isolate a domain, brand or name in its own beat with a pause before it.

- Ask for the name as one flowing word at a slower pace, syllables connected smoothly, stress marked, no separated pauses, no spelling out and no rushing. Separated syllables backfired in testing and produced separated wrong syllables.

- Spell the name correctly in captions and on-screen text regardless of the spoken take.

- Transcription-check the name on every take before captioning. Flag bad drift before finishing the edit and let the user judge whether it is acceptable before posting.

- Accept the honest limit. No prompt technique guarantees pronunciation or face lock. Discipline plus probability is the method, and QC catches failures.

## Chain longer pieces

- Split pieces longer than one generation into segments within the model cap.

- Carry continuity with the previous segment snapshot reference where the platform supports it, or the previous segment last frame as the next start image.

- Declare in each later segment prompt that it continues the same character, scene, light and texture.

- Expect drift to compound across segments. Wardrobe, desk, props and notebook state drift before the face does, so check every segment boundary plus and minus one second.

- Prefer a deliberate visual break, such as a role change with fixed wardrobe per role, over pretending a long chain is one continuous take.

## Edit and caption

- Transcribe the raw take and diff it against the locked dialogue before captioning. Check numbers, prices, counts, names and the call to action word by word.

- Stop and bring the user a clean choice when a line, price or CTA is materially wrong. Never caption over a wrong claim to hide it.

- When the user approves a take as it stands, captions match the audio actually spoken and any garble or drift is flagged for their posting call.

- Build captions, on-screen text, checklists, dashboards and end cards in the edit so every word is exact.

- Match every graphic to the exact words being spoken at that moment. A leaking funnel is drawn as a funnel, not a nearby metaphor.

- Use the real supplied logo file, never a typed or generated substitute. Keep captions clear of the logo and of the graphic carrying the point.

- Normalize loudness to about minus 14 LUFS for social video, check true peak, and export vertical work at 1080x1920. Note that upscaling a 720x1280 render adds no detail.

- Use only licensed music and sound effects, note the licence in QC notes, and credit where the licence requires it.

- Apply the brand profile in [references/brand-profile-example.md](references/brand-profile-example.md) only when that brand is the subject. Fetch the locked brand guide for any other brand before the first version.

## Run QC before delivery

- Extract frames at scene starts, scene ends, segment boundaries and key beats. Read them back against the brief.

- Report landed items, drifted items and a likely cause for each drift. Change one condition per fix.

- Never claim audio, lip sync or motion detail was checked from still frames. Transcription and frame extraction are workarounds, not equivalents of watching and listening.

- Verify duration, resolution, codecs and file size with ffprobe. Run `scripts/video_qc.py` for the mechanical checks.

- Sweep dialogue, on-screen text and caption together for excluded wording, stale counts, invented proof and placeholder labels.

- Write a case card for every experiment with [templates/case-card.md](templates/case-card.md). Record prompt, model, settings, pass line, result, drift, failure cause and lesson.

- Deliver for approval and publish nothing without the user go-ahead on the exact final.

## Handle blocks and queues honestly

- Distinguish failure types before retrying. A weekly limit, a scheduled-generation restriction and a country or region restriction need different routes, and retrying a lasting restriction wastes nothing but time and trust.

- Record the exact block, whether any bytes were produced, and whether the attempt tested the limit at all.

- Keep a queue file with order, brief path, state and route for every waiting piece. Check whether a piece was already generated or delivered before surfacing or retrying it.

- When work is shared with a collaborator, send the briefs, character sheet, brand assets, fonts, QC rules and approval gate as one pack, confirm the pack opened intact, and do not duplicate their queue in-house.

- Offer the code-first fallback when generation is blocked and the piece suits it, such as dashboards, checklists and explainers. State the voice limit plainly when synthetic voice is used.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Record the user own voiceover when synthetic voice is the weak point. Break the script into takes and build the edit around their audio.

- Build a screen or dashboard version in code when exact text matters more than performance, and reserve generation for the talking head.

- Show the first scene or frame against the brief and brand guide before rendering the full piece, so a guide miss is fixed once instead of repeated across the batch.
