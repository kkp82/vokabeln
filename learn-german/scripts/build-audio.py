#!/usr/bin/env python3
"""Records the texts that have no recording yet and adds them to audio/.

Existing files stay as they are, so phones only download what is new.

Needs node, ffmpeg and `pip install sherpa-onnx numpy`, plus the unpacked model
https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2

    python3 scripts/build-audio.py <model folder> [--clips <folder>]

--clips keeps the single MP3s in a folder, so an interrupted run can go on. To record a text again,
delete its entry from audio/index.json first.
"""
import argparse, hashlib, json, subprocess, tempfile
from pathlib import Path

VOICE, SPEED, STEPS = 9, 0.95, 10
CLIPS_PER_FILE = 100
# The model gets these wrong (speech recognition heard e.g. "ehren" for "irren"), so the voice of the
# device reads them.
SKIP = {"irre", "sich irren", "der Narr", "Guatemala", "trugen"}
APP = Path(__file__).resolve().parent.parent
AUDIO = APP / "audio"


def load_model(folder):
    import sherpa_onnx as so
    f = lambda name: str(Path(folder) / name)
    model = so.OfflineTtsSupertonicModelConfig(
        f("duration_predictor.int8.onnx"), f("text_encoder.int8.onnx"), f("vector_estimator.int8.onnx"),
        f("vocoder.int8.onnx"), f("tts.json"), f("unicode_indexer.bin"), f("voice.bin"))
    return so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=model, num_threads=4)))


def record(tts, text, target):
    import numpy as np
    import sherpa_onnx as so
    g = so.GenerationConfig()
    g.sid, g.speed, g.num_steps, g.extra = VOICE, SPEED, STEPS, {"lang": "de"}
    a = tts.generate(text if text[-1] in ".!?" else text + ".", g)
    x, rate = np.array(a.samples), a.sample_rate
    loud = np.where(np.abs(x) > 0.01 * np.abs(x).max())[0]  # cut the silence, same volume for all
    x = x[max(0, loud[0] - int(0.04 * rate)):loud[-1] + int(0.08 * rate)]
    pcm = (x / np.abs(x).max() * 0.85 * 32767).astype("<i2").tobytes()
    part = target.with_suffix(".part")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(rate), "-ac", "1", "-i", "-",
                    "-ar", "24000", "-b:a", "48k", "-id3v2_version", "0", "-write_xing", "0", "-f", "mp3", str(part)],
                   input=pcm, check=True)
    part.rename(target)


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("model")
    p.add_argument("--clips")
    args = p.parse_args()
    clips = Path(args.clips or tempfile.mkdtemp())
    clips.mkdir(parents=True, exist_ok=True)
    texts = json.loads(subprocess.check_output(["node", str(APP / "scripts/list-texts.js")]))
    index_file = AUDIO / "index.json"
    index = json.loads(index_file.read_text()) if index_file.exists() else {"files": [], "clips": {}}
    missing = [t for t in texts if t not in index["clips"] and t not in SKIP]
    path = lambda t: clips / (hashlib.sha256(t.encode()).hexdigest()[:16] + ".mp3")
    todo = [t for t in missing if not path(t).exists()]
    print(f"{len(texts)} texts, {len(missing)} new, {len(todo)} to record")
    if todo:
        tts = load_model(args.model)
        for t in todo:
            record(tts, t, path(t))
    AUDIO.mkdir(exist_ok=True)
    for i in range(0, len(missing), CLIPS_PER_FILE):
        data = b""
        for t in missing[i:i + CLIPS_PER_FILE]:
            clip = path(t).read_bytes()
            index["clips"][t] = [len(index["files"]), len(data), len(clip)]
            data += clip
        name = hashlib.sha256(data).hexdigest()[:12] + ".bin"
        (AUDIO / name).write_bytes(data)
        index["files"].append(name)
    index_file.write_text(json.dumps(index, ensure_ascii=False, separators=(",", ":")))


main()
