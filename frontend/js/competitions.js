// Competitions Module Helper for Codathor

const Competitions = {
    async fetchCompetitions() {
        try {
            const res = await fetch('http://localhost:5000/api/competitions');
            if (res.ok) {
                return await res.json();
            }
        } catch (err) {
            console.log('Using local competition fallback data');
        }
        return [
            { id: 'ai-hackathon', title: 'AI Hackathon 2025', status: 'live', timeRemaining: '3 days' },
            { id: 'blockchain-challenge', title: 'Blockchain Challenge', status: 'upcoming', timeRemaining: 'Starts June 15' },
            { id: 'frontend-challenge', title: 'Web Development Challenge', status: 'live', timeRemaining: '5 days' }
        ];
    }
};

window.Competitions = Competitions;
