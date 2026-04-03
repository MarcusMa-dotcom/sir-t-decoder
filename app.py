from flask import Flask, render_template, request, jsonify
from stream_manager import StreamManager

app = Flask(__name__)
manager = StreamManager()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/streams', methods=['GET'])
def get_streams():
    return jsonify(manager.get_all_streams())

@app.route('/api/streams/<int:stream_id>', methods=['POST'])
def update_stream(stream_id):
    data = request.json
    success = manager.update_stream(stream_id, data)
    return jsonify({"success": success})

@app.route('/api/streams/<int:stream_id>/start', methods=['POST'])
def start_stream(stream_id):
    success = manager.start_stream(stream_id)
    return jsonify({"success": success})

@app.route('/api/streams/<int:stream_id>/stop', methods=['POST'])
def stop_stream(stream_id):
    success = manager.stop_stream(stream_id)
    return jsonify({"success": success})

@app.route('/api/streams/<int:stream_id>/reset', methods=['POST'])
def reset_telemetry(stream_id):
    success = manager.reset_telemetry(stream_id)
    return jsonify({"success": success})

@app.route('/api/devices', methods=['GET'])
def get_devices():
    return jsonify(manager.get_decklink_devices())

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5055, debug=True)
