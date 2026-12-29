---
sidebar_position: 1
sidebar_label: "Video and cameras"
---

# Video and camera classification

[Build the native classifier](README.md) first. Run the commands below in Bash in the `mixtile-ai-kit` directory on the host. For bounding boxes on several streams, use [Multi-stream object detection](../applications/vision/video-detection.md).

Install FFmpeg once and enable pipeline error reporting in the current shell.

```bash
sudo apt-get install -y ffmpeg
set -o pipefail
```

FFmpeg decodes the source, samples five frames per second and writes RGB24
frames to the pipe. The `-` argument makes `classify` read standard input.
It opens ResNet-50 once and prints a frame number, class and inference time
for each crop. These are whole-crop predictions. There are no bounding boxes.
Adjust `fps=5` to change the sampling rate or remove `fps=5,` to process
every decoded frame. Press **Ctrl+C** to stop a live stream.

## Local MP4

For a test clip, copy the included dance video once. Skip this step if
you already have a video on the board.

```bash
sudo docker cp mixtile-ai:/opt/rk3588/devkit/rknn/pose/samples/dance-trio.mp4 runtime/examples/
```

Set `VIDEO` to the sample or your own file. The program reads to the end
of the file. Add `-re` before `-i` for playback at the original speed.

```bash
VIDEO=runtime/examples/dance-trio.mp4
ffmpeg -nostdin -loglevel error -i "$VIDEO" -map 0:v:0 \
  -vf 'fps=5,scale=256:256:force_original_aspect_ratio=increase,crop=224:224' \
  -pix_fmt rgb24 -f rawvideo pipe:1 | \
  ./build/classify models/resnet50.rknn - runtime/examples/synset.txt
```

The ImageNet classifier predicts an object in the center crop. Scenes with
several people can produce misleading labels.

## RTSP camera or video server

Use the camera's complete stream URL, including the stream path. The board
must be able to reach the camera. Check the first video track with
`ffprobe` before starting inference.

```bash
RTSP_URL='rtsp://192.168.1.20:554/stream'
ffprobe -v error -rtsp_transport tcp -select_streams v:0 \
  -show_entries stream=codec_name,width,height "$RTSP_URL"
ffmpeg -nostdin -loglevel error -rtsp_transport tcp -i "$RTSP_URL" -map 0:v:0 \
  -vf 'fps=5,scale=256:256:force_original_aspect_ratio=increase,crop=224:224' \
  -pix_fmt rgb24 -f rawvideo pipe:1 | \
  ./build/classify models/resnet50.rknn - runtime/examples/synset.txt
```

If your camera only supports UDP, change `tcp` to `udp` in both commands.
If H.264 reports missing reference frames when you connect, wait for the
next keyframe. If warnings continue, check the stream in `ffprobe`.
Try a lower-resolution substream if the board falls behind on decoding.

## USB camera

Check the device names first. Choose the video capture node for your USB
camera. Rockchip boards may also expose HDMI and codec devices.

```bash
grep -H . /sys/class/video4linux/video*/name
CAMERA=/dev/video0
ffmpeg -nostdin -loglevel error -f v4l2 -i "$CAMERA" -map 0:v:0 \
  -vf 'fps=5,scale=256:256:force_original_aspect_ratio=increase,crop=224:224' \
  -pix_fmt rgb24 -f rawvideo pipe:1 | \
  ./build/classify models/resnet50.rknn - runtime/examples/synset.txt
```

If capture fails, check permissions with `ls -l "$CAMERA"` and list supported
modes with `ffmpeg -f v4l2 -list_formats all -i "$CAMERA"`. Select a supported
mode with options such as `-video_size 640x480 -framerate 30` before `-i`.
