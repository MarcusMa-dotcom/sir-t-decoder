# Sir-T Decoder

![Sir-T Decoder Logo](static/logo.png)

Sir-T Decoder is a professional, high-performance 4-channel SRT-to-DeckLink decoder application. It is designed for broadcast environments where high A/V synchronicity and multi-channel audio support are critical.

![Dashboard Overview](docs/img/dashboard_overview.png)

## Features

- **4 Independent Channels:** Configure up to 4 concurrent SRT streams (Caller or Listener mode).
- **Blackmagic DeckLink Support:** Direct SDI output via Blackmagic hardware.
- **16-Channel Audio:** Embedded SDI audio support with focus on A/V sync.
- **High Synchronicity:** Uses professional FFmpeg parameters (`aresample=async=1`, `vsync 1`) to keep audio and video locked.
- **Premium Dark Mode UI:** Modern, responsive Vue.js dashboard with neon aesthetics.
- **Real-time Telemetry:** Live monitoring of Bitrate (Mbit/s), Packet Loss, RTT, Retransmissions, and Dropped Packets.
- **Auto-Restart:** Automatically attempts to reconnect streams after 1 second if the connection drops.
- **Editable Channel Names:** Click on a channel header to rename it for easier identification (e.g., "Camera 1", "Main Feed").
- **Visual Feedback:** Smooth pulse animations for "Connecting" (Orange) and "Playing" (Green) states.

## Quick Start

1. Ensure FFmpeg with `libsrt` and `decklink` support is installed.
2. Install Python dependencies: `pip install -r requirements.txt`
3. Start the server: `python app.py`
4. Open your browser at `http://127.0.0.1:5055`

## Documentation

- [Installation Guide (macOS, Windows, Ubuntu)](INSTALL.md)
- [User Walkthrough / Walkaround](WALKTHROUGH.md)

## Roadmap

- **JSON API:** Comprehensive external control via a RESTful JSON API is planned for a future release.
- **SMPTE ST 2110:** Native support for professional IP-based media transport (ST 2110) will be added in upcoming licensed versions.

## License
MIT License
