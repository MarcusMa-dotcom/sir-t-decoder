# Sir-T Decoder: Walkthrough & Walkaround

This document provides a guided tour of the features and operational flow of the Sir-T Decoder.

## 1. The Dashboard Overview
When you open `http://127.0.0.1:5055`, you are greeted by the **4-Channel Grid**. Each channel is independent and has its own configuration and status card.

## 2. Configuring a Channel
To set up a stream, look at the **Settings** card on the right side of each channel block:

![Active Stream Setup](docs/img/active_stream.png)

- **Channel Renaming:** Click directly on the "Channel X" title at the top to type a custom name. It saves automatically.
- **SRT Mode:** Choose **Listener** if you want the decoder to wait for an incoming connection, or **Caller** to connect to a specific IP.
- **Port & Latency:** Standard SRT parameters. Default latency is 200ms.
- **DeckLink Output:** Select your physical Blackmagic output. If you select "None", it will run in a virtual test mode (sending data to `/dev/null`).

## 3. Starting the Stream
Click the **Start Stream** button. 
- **Auto-Save:** All settings are saved to the server the moment you click Start.
- **UI Locking:** While the stream is active (Waiting or Playing), settings are locked to prevent configuration errors. Stop the stream to make changes.

## 4. Understanding Animations & Status
In the **Current Status** card:
- **Stopped (Square Icon):** The channel is inactive.
- **Connecting (Orange Pulsing Radio Icon):** The app is waiting for a handshake or trying to reach the caller. It pulses like a radar.
- **Playing (Green Pulsing Activity Icon):** The stream is active and data is being decoded.

## 5. Telemetry & Monitoring
Under the live **Bitrate (Mbit/s)** display, you will find the telemetry grid:
- **Loss:** Percentage of lost packets.
- **RTT:** Round Trip Time in milliseconds.
- **Retrans:** Number of retransmitted packets.
- **Dropped:** Packets dropped due to late arrival (jitter buffer).
- **Reset Button:** Click the small circular arrow icon to reset telemetry counters to zero.

## 6. Auto-Restart Logic
The Sir-T Decoder features a robust auto-restart mechanism. If a connection fails or is interrupted:
1. The status changes to **Waiting**.
2. The system waits **1 second**.
3. It automatically attempts to reconnect.
This loop continues until you manually click **Stop Stream**.
