# Installation Guide: Sir-T Decoder

This guide covers the installation of Sir-T Decoder on macOS, Windows, and Ubuntu.

## Prerequisites

All platforms require **FFmpeg** installed with `libsrt` and `decklink` (Blackmagic) support.

---

## 1. macOS Installation (Recommended)

### Install Homebrew & Dependencies
```bash
# Install Homebrew if not already installed
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install FFmpeg with SRT support
brew install ffmpeg

# For DeckLink support, install Blackmagic Desktop Video
# Download from: https://www.blackmagicdesign.com/support/family/capture-and-playback
```

### Setup Application
```bash
cd /path/to/sirT
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

---

## 2. Windows Installation

### Update FFmpeg
1. Download a modern FFmpeg build (e.g., from [gyan.dev](https://www.gyan.dev/ffmpeg/builds/)) that includes `libsrt`.
2. Add the `bin` folder to your System PATH.
3. Install **Blackmagic Desktop Video Setup** for Windows.

### Setup Application
1. Open PowerShell or Command Prompt in the project folder.
2. `python -m venv venv`
3. `.\venv\Scripts\activate`
4. `pip install -r requirements.txt`

---

## 3. Ubuntu / Linux Installation

### Install Dependencies
```bash
sudo apt update
sudo apt install python3-venv python3-pip ffmpeg libsrt-openssl-dev

# Note: For DeckLink support on Linux, you must install the Blackmagic Desktop Video Linux drivers 
# and potentially compile FFmpeg from source with --enable-decklink if the repo version lacks it.
```

### Setup Application
```bash
cd /path/to/sirT
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

---

## Running the Application

To start the server on any platform:
```bash
# Activate virtual environment first
python app.py
```
Access the UI via: **http://localhost:5055**
