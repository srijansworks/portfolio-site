"""Card video for the Parkinson's research page: synthetic IR eye + the real pupil detector's output.

Run with the pd-eye-tracking virtualenv, from this repo's root:
    ~/Documents/Projects/pd-eye-tracking/eye-tracking/.venv/bin/python source/previews/render_pd_preview.py
The eye is rendered (no person, no hardware); the circle, crosshair and heatmap are live detector output.
"""
import subprocess
from pathlib import Path

import cv2
import numpy as np
import torch
from eyetrack.nearir.nn_model import IN_H, IN_W
from eyetrack.nearir.render import EyeCamera, EyeState, render
from eyetrack.nearir.tracker import NearIRTracker

OUT = Path(__file__).resolve().parents[2] / "assets/media/parkinsons"
FPS, N = 30, 180
W, EYE_H, BAR_H = 660, 495, 105          # 1.1 aspect, same as the card
TEAL, WHITE = (190, 220, 60), (235, 235, 235)

# (start frame, gaze x deg, gaze y deg): quick jumps with holds, like the saccade task
TARGETS = [(0, 0, 0), (30, -10, 0), (60, 10, 0), (90, 0, -5), (120, -8, 4), (150, 0, 0)]


def state(i):
    k = max(j for j, t in enumerate(TARGETS) if t[0] <= i)
    start, gx, gy = TARGETS[k]
    _, px, py = TARGETS[k - 1] if k else TARGETS[0]
    a = min(1.0, (i - start) / 3)                       # a saccade takes about 100 ms
    pupil = 4.0 + 0.8 * np.sin(2 * np.pi * i / N)
    lid = 1.0 - max(0.0, 1.0 - abs(i - 110) / 4)        # one blink
    return EyeState(px + (gx - px) * a, py + (gy - py) * a, pupil, lid)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    cam, rng, tracker = EyeCamera(), np.random.default_rng(3), NearIRTracker(method="hybrid")
    mp4 = OUT / "pupil-tracking.mp4"
    enc = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "bgr24",
                            "-s", f"{W}x{EYE_H + BAR_H}", "-r", str(FPS), "-i", "-", "-an", "-c:v", "libx264",
                            "-pix_fmt", "yuv420p", "-crf", "24", "-movflags", "+faststart", str(mp4)],
                           stdin=subprocess.PIPE)
    errors, s = [], W / cam.width
    for i in range(N):
        gray, truth = render(cam, state(i), rng)
        p = tracker._detect(gray)
        view = cv2.cvtColor(cv2.resize(gray, (W, EYE_H), interpolation=cv2.INTER_CUBIC), cv2.COLOR_GRAY2BGR)
        if p.ok:
            c = (int(round(p.cx * s)), int(round(p.cy * s)))
            if not np.isnan(p.major):
                cv2.ellipse(view, (c, (p.major * s, p.minor * s), p.angle), TEAL, 2, cv2.LINE_AA)
            cv2.drawMarker(view, c, TEAL, cv2.MARKER_CROSS, 26, 2, cv2.LINE_AA)
            if truth["visible_fraction"] > 0.95:
                errors.append(float(np.hypot(p.cx - truth["cx"], p.cy - truth["cy"])))

        with torch.no_grad():
            small = cv2.resize(gray, (IN_W, IN_H), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
            logits = tracker.net.model(torch.from_numpy(small).to(tracker.net.device)[None, None])
            heat = torch.sigmoid(logits - logits.max() + 4)[0].cpu().numpy()    # display scaling only
        heat = cv2.applyColorMap((heat * 255).astype(np.uint8), cv2.COLORMAP_INFERNO)

        bar = np.full((BAR_H, W, 3), 24, np.uint8)
        bar[7:98, 14:135] = cv2.resize(heat, (121, 91))
        for y, text, col in ((34, "network heatmap: where is the pupil?", WHITE),
                             (62, f"pupil found  x {p.cx:5.1f}  y {p.cy:5.1f} px" if p.ok else "no pupil: blink",
                              TEAL if p.ok else (80, 170, 240)),
                             (88, "synthetic infrared eye, no real person", (150, 150, 150))):
            cv2.putText(bar, text, (152, y), cv2.FONT_HERSHEY_SIMPLEX, 0.6, col, 1, cv2.LINE_AA)
        frame = np.vstack([view, bar])
        if i == 45:
            cv2.imwrite(str(OUT / "pupil-tracking-poster.jpg"), frame, [cv2.IMWRITE_JPEG_QUALITY, 90])
        enc.stdin.write(frame.tobytes())
    enc.stdin.close()
    assert enc.wait() == 0, "ffmpeg failed"
    med, worst = np.median(errors), max(errors)
    print(f"{len(errors)} open-eye frames, pupil error median {med:.2f} px, worst {worst:.2f} px (320x240)")
    assert len(errors) > 140 and med < 1.0, "detector did not follow the synthetic eye"


if __name__ == "__main__":
    main()
