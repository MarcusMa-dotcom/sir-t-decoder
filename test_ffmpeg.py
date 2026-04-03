import subprocess
import re

cmd = [
    "ffmpeg", "-hide_banner", "-y",
    "-f", "lavfi", "-i", "testsrc=duration=5:size=1280x720:rate=30",
    "-f", "null", "-"
]

process = subprocess.Popen(cmd, stderr=subprocess.PIPE, universal_newlines=True)
for line in process.stderr:
    print(repr(line))
    bitrate_match = re.search(r"bitrate=\s*([\d.]+)\s*([kKmM]bits)/s", line)
    if bitrate_match:
        print("MATCH:", bitrate_match.groups())

process.wait()
