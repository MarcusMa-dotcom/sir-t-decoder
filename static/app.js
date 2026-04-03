/**
 * Sir-T Decoder Frontend Logic
 * Handles real-time telemetry polling, stream state management, and UI reactivity via Vue.js.
 */
const { createApp, ref, onMounted } = Vue;

createApp({
    setup() {
        const streams = ref({});
        const devices = ref([]);

        const fetchStreams = async () => {
            /** Polls the backend for the current status and statistics for all 4 channels. */
            try {
                const res = await fetch('/api/streams');
                const fetched = await res.json();
                
                if (Object.keys(streams.value).length === 0) {
                    streams.value = fetched;
                } else {
                    for (const id in fetched) {
                        if (streams.value[id]) {
                            streams.value[id].status = fetched[id].status;
                            streams.value[id].bitrate = fetched[id].bitrate;
                            streams.value[id].loss = fetched[id].loss;
                            streams.value[id].rtt = fetched[id].rtt;
                            streams.value[id].retrans = fetched[id].retrans;
                            streams.value[id].dropped = fetched[id].dropped;
                        }
                    }
                }
                
                // Re-render icons after data changes
                setTimeout(() => {
                    lucide.createIcons();
                }, 50);
            } catch (err) {
                console.error("Failed to fetch streams", err);
            }
        };

        const fetchDevices = async () => {
            try {
                const res = await fetch('/api/devices');
                devices.value = await res.json();
            } catch (err) {
                console.error("Failed to fetch devices", err);
            }
        };

        const saveName = async (id) => {
            try {
                const streamData = streams.value[id];
                await fetch(`/api/streams/${id}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(streamData)
                });
            } catch (err) {
                console.error("Failed to save name", err);
            }
        };

        const toggleStream = async (id) => {
            /** Starts or stops a stream. Auto-saves configuration before starting. */
            try {
                const streamData = streams.value[id];
                if (streamData.status === 'stopped') {
                    // Save latest settings first
                    await fetch(`/api/streams/${id}`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(streamData)
                    });
                    await fetch(`/api/streams/${id}/start`, { method: 'POST' });
                } else {
                    await fetch(`/api/streams/${id}/stop`, { method: 'POST' });
                }
                await fetchStreams();
            } catch (err) {
                console.error(err);
            }
        };

        const resetTelemetry = async (id) => {
            try {
                await fetch(`/api/streams/${id}/reset`, { method: 'POST' });
                await fetchStreams();
            } catch (err) {
                console.error("Failed to reset telemetry", err);
            }
        };

        onMounted(() => {
            fetchDevices();
            fetchStreams();
            // Poll for status updates
            setInterval(fetchStreams, 2000);
            lucide.createIcons();
        });

        return {
            streams,
            devices,
            saveName,
            toggleStream,
            resetTelemetry
        };
    }
}).mount('#app');
