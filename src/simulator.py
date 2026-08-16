import random

class RealTimeSensorSimulator:
    def __init__(self, base_bpm=75, base_spo2=98):
        self.bpm = base_bpm
        self.spo2 = base_spo2

    def fetch_sensor_data(self):
        # BPM Fluctuation
        self.bpm += random.choice([-3, -2, -1, 0, 1, 2, 3, 5, -5])
        self.bpm = max(45, min(self.bpm, 140)) # Limit between 45-140
        
        # SpO2 Fluctuation (Oxygen Level 90-100%)
        self.spo2 += random.choice([-1, 0, 0, 0, 1])
        self.spo2 = max(90, min(self.spo2, 100))
        
        return {
            "bpm": self.bpm,
            "spo2": self.spo2
        }