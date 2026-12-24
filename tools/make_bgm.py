"""配布元の ogg から bgm.mp3 を作る。mp3 は 頭と終わりに 無音が付くので、前後に のりしろを 0.5秒ずつ 足し、アプリ側は まん中だけを くり返す。
使い方: python tools/make_bgm.py musicbox2_cute_tune.ogg"""
import subprocess, sys
import numpy as np
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-f', 'f32le', '-ac', '1', '-ar', '44100', '-'], capture_output=True, check=True).stdout
a = np.frombuffer(raw, dtype='<f4'); n = 22050
a = np.concatenate([a[-n:], a, a[:n]]) * (.6 / abs(a).max())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '1', '-ar', '44100', '-i', '-', '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '80k', 'bgm.mp3'], input=a.astype('<f4').tobytes(), check=True)
print('くり返しの長さ', (len(a) - 2 * n) / 44100, '秒')
