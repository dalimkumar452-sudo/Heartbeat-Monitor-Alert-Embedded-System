const ctx = document.getElementById('telemetryChart').getContext('2d');

// Create beautiful gradient fill for the chart
let gradient = ctx.createLinearGradient(0, 0, 0, 400);
gradient.addColorStop(0, 'rgba(0, 242, 254, 0.4)');
gradient.addColorStop(1, 'rgba(0, 242, 254, 0.0)');

const telemetryChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: [],
        datasets: [{
            label: 'Heart Rate (BPM)',
            data: [],
            borderColor: '#00f2fe',
            backgroundColor: gradient,
            borderWidth: 3,
            fill: true,
            tension: 0.4, // Smooth curves
            pointRadius: 0, // Hide points for a cleaner look
            pointHitRadius: 10
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
            duration: 0 // Smooth continuous flow
        },
        plugins: {
            legend: { display: false }
        },
        scales: {
            x: { 
                grid: { display: false, color: 'rgba(255,255,255,0.05)' },
                ticks: { color: '#94a3b8', font: { family: 'Share Tech Mono' } }
            },
            y: { 
                grid: { color: 'rgba(255,255,255,0.05)', borderDash: [5, 5] },
                min: 40, max: 150,
                ticks: { color: '#94a3b8', font: { family: 'Share Tech Mono' } }
            }
        }
    }
});

const socket = io();

socket.on('telemetry_stream', function(data) {
    // Update Values
    document.getElementById('metric-bpm').innerText = data.bpm;
    document.getElementById('metric-spo2').innerText = data.spo2;
    
    const statusEl = document.getElementById('metric-status');
    const bpmCard = document.getElementById('card-bpm');
    const statusCard = document.getElementById('card-status');
    const sysDot = document.getElementById('sys-pulse');
    const sysText = document.getElementById('sys-status');

    statusEl.innerText = data.status;

    // Handle Alerts UI
    if (data.severity === 'danger') {
        statusEl.className = "metric-value status-danger";
        bpmCard.classList.add('danger-glow');
        statusCard.classList.add('danger-glow');
        document.getElementById('metric-bpm').style.color = '#ef4444';
        
        sysDot.style.backgroundColor = '#ef4444';
        sysText.className = "badge-alert";
        sysText.innerText = "CRITICAL ALERT";
        telemetryChart.data.datasets[0].borderColor = '#ef4444'; // Make chart red
    } else {
        statusEl.className = "metric-value status-normal";
        bpmCard.classList.remove('danger-glow');
        statusCard.classList.remove('danger-glow');
        document.getElementById('metric-bpm').style.color = '#e2e8f0';
        
        sysDot.style.backgroundColor = '#10b981';
        sysText.className = "badge-normal";
        sysText.innerText = "SYSTEM ONLINE";
        telemetryChart.data.datasets[0].borderColor = '#00f2fe'; // Make chart blue
    }

    // Dynamic Chart Update
    if (telemetryChart.data.labels.length > 40) {
        telemetryChart.data.labels.shift();
        telemetryChart.data.datasets[0].data.shift();
    }

    telemetryChart.data.labels.push(data.timestamp);
    telemetryChart.data.datasets[0].data.push(data.bpm);
    telemetryChart.update();
});