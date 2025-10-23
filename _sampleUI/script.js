
document.addEventListener('DOMContentLoaded', () => {
    let socket = null;

    // Socket connection management
    const socketUrlInput = document.getElementById('socket-url');
    const connectBtn = document.getElementById('connect-btn');
    const disconnectBtn = document.getElementById('disconnect-btn');

    connectBtn.addEventListener('click', () => {
        const url = socketUrlInput.value;
        if (!url) return;

        if (socket) {
            socket.close();
        }

        socket = new WebSocket(url);
        socket.onopen = () => {
            console.log('WebSocket connected');
            logContainer.innerHTML += `<div class="log-entry text-green-400">[SYSTEM] Connected to ${url}</div>`;
            // Show connection status
            const statusIndicator = document.getElementById('connection-status');
            if (statusIndicator) {
                statusIndicator.innerHTML = `
                    <span class="flex items-center">
                        <span class="h-2 w-2 rounded-full bg-green-500 mr-2"></span>
                        Connected
                    </span>
                `;
            }
            if (document.getElementById('auto-scroll')?.checked) {
                logContainer.scrollTop = logContainer.scrollHeight;
            }
        };
socket.onmessage = (event) => {
            const message = JSON.parse(event.data);
            const logEntry = document.createElement('div');
            logEntry.className = `log-entry text-gray-400`;
            logEntry.textContent = `[WEBSOCKET] ${new Date().toISOString().substring(11, 23)} - ${message.data}`;
            logContainer.appendChild(logEntry);
            
            if (document.getElementById('auto-scroll')?.checked) {
                logContainer.scrollTop = logContainer.scrollHeight;
            }
        };
        socket.onerror = (error) => {
            console.error('WebSocket error:', error);
            logContainer.innerHTML += `<div class="log-entry text-red-400">[SYSTEM] WebSocket error: ${error.message || 'Unknown error'}</div>`;
            // Show connection status
            const statusIndicator = document.getElementById('connection-status');
            if (statusIndicator) {
                statusIndicator.innerHTML = `
                    <span class="flex items-center">
                        <span class="h-2 w-2 rounded-full bg-red-500 mr-2"></span>
                        Connection Failed
                    </span>
                `;
            }
        };
        socket.onclose = () => {
            console.log('WebSocket disconnected');
            logContainer.innerHTML += `<div class="log-entry text-yellow-400">[SYSTEM] Disconnected from ${url}</div>`;
            // Show connection status
            const statusIndicator = document.getElementById('connection-status');
            if (statusIndicator) {
                statusIndicator.innerHTML = `
                    <span class="flex items-center">
                        <span class="h-2 w-2 rounded-full bg-gray-500 mr-2"></span>
                        Disconnected
                    </span>
                `;
            }
        };
});

    disconnectBtn.addEventListener('click', () => {
        if (socket) {
            socket.close();
            socket = null;
        }
    });

    // Tab switching functionality
const logTab = document.getElementById('log-tab');
    const settingsTab = document.getElementById('settings-tab');
    const logContent = document.getElementById('log-content');
    const settingsContent = document.getElementById('settings-content');

    logTab.addEventListener('click', () => {
        logTab.classList.add('active');
        logTab.classList.add('border-blue-500');
        logTab.classList.add('text-blue-400');
        logTab.classList.remove('text-gray-400');
        
        settingsTab.classList.remove('active');
        settingsTab.classList.remove('border-blue-500');
        settingsTab.classList.remove('text-blue-400');
        settingsTab.classList.add('text-gray-400');
        
        logContent.classList.add('active');
        settingsContent.classList.remove('active');
    });

    settingsTab.addEventListener('click', () => {
        settingsTab.classList.add('active');
        settingsTab.classList.add('border-blue-500');
        settingsTab.classList.add('text-blue-400');
        settingsTab.classList.remove('text-gray-400');
        
        logTab.classList.remove('active');
        logTab.classList.remove('border-blue-500');
        logTab.classList.remove('text-blue-400');
        logTab.classList.add('text-gray-400');
        
        settingsContent.classList.add('active');
        logContent.classList.remove('active');
    });

    // Simulate log output
    const logContainer = document.querySelector('#log-content .log-entry').parentNode;
    const logLevels = ['INFO', 'WARNING', 'ERROR', 'DEBUG', 'VERBOSE'];
    const logColors = ['text-green-400', 'text-yellow-400', 'text-red-400', 'text-blue-400', 'text-gray-400'];
    
    function addRandomLogEntry() {
        const randomIndex = Math.floor(Math.random() * logLevels.length);
        const timestamp = new Date().toISOString().substring(11, 23);
        const logEntry = document.createElement('div');
        logEntry.className = `log-entry ${logColors[randomIndex]}`;
        logEntry.textContent = `[${logLevels[randomIndex]}] ${timestamp} - This is a sample log message ${Math.floor(Math.random() * 10000)}`;
        logContainer.appendChild(logEntry);
        
        // Auto-scroll if enabled
        if (document.getElementById('auto-scroll')?.checked) {
            logContainer.scrollTop = logContainer.scrollHeight;
        }
    }

    // Add logs periodically
    setInterval(addRandomLogEntry, 1500);

    // Initial logs
    for (let i = 0; i < 5; i++) {
        setTimeout(addRandomLogEntry, i * 300);
    }
});