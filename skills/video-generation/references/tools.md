# Verified Tools and Gotchas

Verified on a Linux VM with no GPU in late 2026. Treat versions as a snapshot, not requirements.

- FFmpeg for encode, loudness, frame extraction and joins. Verify every final with ffprobe.
- MoviePy for compositing. Position functions receive clip-local time, not global time. Large bold text clips can clip glyphs, so render text with PIL onto transparent PNGs and composite as image clips. Audio volume uses the MultiplyVolume effect, not a with_volume method.
- PIL for exact text panels, dashboards, checklists and end cards.
- Manim for animated diagrams. PIL frames stay the tool for static frames.
- faster-whisper for plain transcript checks. WhisperX for word-level caption timing.
- Piper for synthetic voiceover drafts. No Piper voice sounds fully human, so label it a draft voice and prefer the user recording for publish-ready audio.
- Remotion and HyperFrames for code-first video where a web stack fits.
- Blender Cycles CPU rendering works without GPU. EEVEE needs GPU.
- Openverse for licensed images and audio. Check the licence on each item and avoid non-commercial material for monetised video.
- librosa for beat detection when cuts sync to music.

## Gotchas

- Generated 9:16 renders may come out at 720x1280. Upscaling to 1080x1920 adds no detail.
- Small tmpfs mounts break large installs and renders. Point TMPDIR at the big disk.
- Model and voice downloads can be flaky. Pre-download with resumable transfers.
- A generation block message decides the route. Weekly limit, scheduled restriction and region restriction are different failures.
