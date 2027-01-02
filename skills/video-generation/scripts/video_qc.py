#!/usr/bin/env python3
"""Mechanical QC for a finished or raw video.

Usage:
  python3 scripts/video_qc.py path/to/video.mp4 [--frames DIR] [--transcript FILE --script FILE]

Reports ffprobe stream facts, extracts frames at beat fractions, and diffs a
transcript against the locked script word by word when both are supplied.
It does not judge audio quality, lip sync or motion. Those need a human.
"""
import argparse
import difflib
import json
import re
import subprocess
import sys
from pathlib import Path


def probe(path):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries",
         "format=duration,size:stream=codec_name,width,height,r_frame_rate",
         "-of", "json", str(path)],
        capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def extract_frames(path, duration, out_dir):
    out_dir.mkdir(parents=True, exist_ok=True)
    made = []
    for label, frac in [("start", 0.05), ("quarter", 0.25), ("half", 0.5),
                        ("three-quarter", 0.75), ("end", 0.95)]:
        target = out_dir / f"{label}.jpg"
        subprocess.run(
            ["ffmpeg", "-y", "-v", "error", "-ss", str(duration * frac),
             "-i", str(path), "-frames:v", "1", str(target)],
            check=True)
        made.append(str(target))
    return made


def words(text):
    return re.findall(r"[a-z0-9.]+", text.lower())


def diff_words(script, transcript):
    a, b = words(script), words(transcript)
    matcher = difflib.SequenceMatcher(a=a, b=b)
    lines = []
    for tag, i1, i2, j1, j2 in matcher.get_opcodes():
        if tag != "equal":
            lines.append(f"{tag}: script {a[i1:i2]} vs transcript {b[j1:j2]}")
    return lines


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("video")
    parser.add_argument("--frames", help="directory for extracted QC frames")
    parser.add_argument("--transcript", help="transcript text file")
    parser.add_argument("--script", help="locked dialogue text file")
    args = parser.parse_args()

    path = Path(args.video)
    if not path.exists():
        print(f"missing file: {path}", file=sys.stderr)
        return 1
    info = probe(path)
    fmt = info.get("format", {})
    duration = float(fmt.get("duration", 0))
    print(f"duration_seconds: {duration:.3f}")
    print(f"size_bytes: {fmt.get('size')}")
    for stream in info.get("streams", []):
        print("stream:", stream.get("codec_name"),
              stream.get("width", ""), stream.get("height", ""),
              stream.get("r_frame_rate", ""))
    if args.frames:
        for frame in extract_frames(path, duration, Path(args.frames)):
            print("frame:", frame)
    if args.transcript and args.script:
        script = Path(args.script).read_text()
        transcript = Path(args.transcript).read_text()
        diffs = diff_words(script, words(transcript) and transcript)
        if diffs:
            print("dialogue_diff:")
            for line in diffs:
                print(" ", line)
        else:
            print("dialogue_diff: exact")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
