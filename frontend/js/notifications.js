// Notifications & Realtime updates for Codathor

document.addEventListener('DOMContentLoaded', () => {
    const badge = document.getElementById('notification-badge');

    // Attempt Socket.IO connection if library is available
    if (typeof io !== 'undefined') {
        try {
            const socket = io('http://localhost:5000', { autoConnect: false });
            socket.connect();

            socket.on('notification', (data) => {
                if (badge) {
                    badge.textContent = data.count || '!';
                    badge.style.display = 'inline-block';
                }
            });
        } catch (e) {
            console.log('Socket.IO offline or backend not started yet');
        }
    }
});
