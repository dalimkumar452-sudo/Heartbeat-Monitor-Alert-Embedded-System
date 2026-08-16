ProPulse: Enterprise Heartbeat Telemetry & Alert Engine

ProPulse is an advanced, production-grade embedded systems prototype that simulates and visualizes real-time physiological data (Heart Rate and SpO2). It features an ultra-premium, dark-themed dashboard equipped with a smooth electrocardiogram (ECG) telemetry stream and an automated clinical threshold alert system.

![Project Status](https://img.shields.io/badge/Status-Operational-brightgreen)
![Python Version](https://img.shields.io/badge/Python-3.8%2B-blue)
![Framework](https://img.shields.io/badge/Framework-Flask%20%7C%20Socket.IO-orange)
![License](https://img.shields.io/badge/License-MIT-purple)

## 🌟 Key Features

* **Real-Time Telemetry:** Continuous simulation and display of Heart Rate (BPM) and Blood Oxygen Levels (SpO2).
* **Automated Alert System:** Triggers immediate visual warnings for Tachycardia (High BPM), Bradycardia (Low BPM), and Low Oxygen levels.
* **Enterprise Dashboard:** Built with HTML/CSS/JS featuring Neon Glow Effects, Glassmorphism, and a modern UI/UX design inspired by ICU monitors and Grafana.
* **Smooth ECG Graph:** Uses Chart.js with gradient fills and smooth curve tensions for realistic pulse visualization.
* **WebSocket Integration:** Powered by Flask-SocketIO for instant, bi-directional, and low-latency data streaming from backend to frontend.

## 📂 Project Architecture

```text
Heartbeat-Monitor-Alert-Embedded-System/
│
├── config/
│   └── settings.json            # Threshold and system configurations
├── src/
│   ├── app.py                   # Main Flask application and WebSockets
│   ├── simulator.py             # Sensor data simulation logic (BPM & SpO2)
│   └── logger.py                # System event logging
├── static/
│   ├── css/dashboard.css        # Premium dark-theme styling
│   └── js/real_time_chart.js    # Chart.js logic and Socket.IO client
├── templates/
│   └── dashboard.html           # Main frontend layout
├── requirements.txt             # Project dependencies
└── README.md
🛠️ Technology Stack
Backend: Python, Flask, Flask-SocketIO

Frontend: HTML5, CSS3, JavaScript (Vanilla)

Visualization: Chart.js

Communication: WebSockets

Typography & Icons: Google Fonts (Inter, Share Tech Mono), FontAwesome

🚀 Installation & Setup Guide
Follow these steps to run the dashboard on your local machine.

1. Clone the Repository
Bash
git clone https://github.com/dalimkumar452-sudo/Heartbeat-Monitor-Alert-Embedded-System.git
cd Heartbeat-Monitor-Alert-Embedded-System
2. Set Up a Virtual Environment (Recommended)
Bash
python -m venv .venv
# Activate on Windows:
.venv\Scripts\activate
# Activate on macOS/Linux:
source .venv/bin/activate
3. Install Dependencies
Bash
pip install -r requirements.txt
4. Run the Application
Bash
python src/app.py
5. Access the Dashboard
Open your web browser and navigate to:
http://127.0.0.1:5000/

⚙️ Configuration
You can adjust the physiological thresholds and refresh rates by editing the config/settings.json file:

JSON
{
  "BPM_HIGH_THRESHOLD": 100,
  "BPM_LOW_THRESHOLD": 60,
  "REFRESH_RATE_SEC": 1,
  "LOG_FILE_PATH": "logs/system_events.log"
}
⚠️ Educational & Medical Disclaimer
IMPORTANT: This project is an educational prototype and a simulation tool designed for learning Embedded Systems, IoT, and Web Telemetry. It is NOT a medical diagnostic device. The simulated readings and threshold alerts must never be used for actual medical diagnosis, decisions, or patient care.

🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the issues page if you want to contribute.

Developed as an advanced proof-of-work project for Embedded Systems & IoT monitoring.