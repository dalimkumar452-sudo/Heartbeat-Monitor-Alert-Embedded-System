import json
import time
from flask import Flask, render_template
from flask_socketio import SocketIO
from simulator import RealTimeSensorSimulator

app = Flask(__name__, template_folder='../templates', static_folder='../static')
socketio = SocketIO(app, cors_allowed_origins="*")

config = {
    "BPM_HIGH_THRESHOLD": 100,
    "BPM_LOW_THRESHOLD": 60,
    "REFRESH_RATE_SEC": 1
}

simulator = RealTimeSensorSimulator()

@app.route('/')
def dashboard():
    return render_template('dashboard.html', config=config)

def telemetry_worker():
    while True:
        try:
            data = simulator.fetch_sensor_data()
            bpm = data['bpm']
            spo2 = data['spo2']
            
            status = "NORMAL"
            severity = "normal"

            if bpm > config['BPM_HIGH_THRESHOLD']:
                status = "TACHYCARDIA ALERT"
                severity = "danger"
            elif bpm < config['BPM_LOW_THRESHOLD']:
                status = "BRADYCARDIA ALERT"
                severity = "danger"
            elif spo2 < 95:
                status = "LOW OXYGEN WARNING"
                severity = "warning"

            payload = {
                'timestamp': time.strftime('%H:%M:%S'),
                'bpm': bpm,
                'spo2': spo2,
                'status': status,
                'severity': severity
            }
            
            socketio.emit('telemetry_stream', payload)
        except Exception as e:
            print(f"Error: {e}")
            
        socketio.sleep(config['REFRESH_RATE_SEC'])

@socketio.on('connect')
def handle_client_connection():
    socketio.start_background_task(telemetry_worker)

if __name__ == '__main__':
    socketio.run(app, host='127.0.0.1', port=5000, debug=False)