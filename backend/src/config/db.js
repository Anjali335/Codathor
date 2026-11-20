// Database Configuration & Connection
// Supports in-memory data store with easy extension for MongoDB / PostgreSQL

const db = {
    users: [
        { id: 1, name: 'Admin', email: 'admin@codathor.com', role: 'admin' }
    ],
    competitions: [
        {
            id: 'ai-hackathon',
            title: '🤖 AI Hackathon 2025',
            description: 'Build revolutionary machine learning models to solve climate change challenges',
            fee: 'Free',
            status: 'live',
            timeRemaining: '3 days'
        },
        {
            id: 'blockchain-challenge',
            title: '⛓️ Blockchain Challenge',
            description: 'Develop innovative DeFi solutions on Ethereum network',
            fee: 'Free',
            status: 'upcoming',
            timeRemaining: 'Starts June 15'
        },
        {
            id: 'frontend-challenge',
            title: '🎨 Web Development Challenge',
            description: 'Create the most responsive and accessible frontend interface',
            fee: 'Free',
            status: 'live',
            timeRemaining: '5 days'
        }
    ],
    jobs: [
        {
            id: 1,
            title: 'Frontend Developer Intern',
            company: 'TechCorp',
            location: 'Remote',
            type: 'Internship',
            stipend: '₹25,000/month'
        },
        {
            id: 2,
            title: 'Junior Full Stack Engineer',
            company: 'CodeFlow',
            location: 'Bangalore, India',
            type: 'Full-time',
            stipend: '₹8,00,000/year'
        }
    ]
};

const connectDB = async () => {
    try {
        console.log('✅ In-memory database initialized');
    } catch (error) {
        console.error('❌ Database connection error:', error);
        process.exit(1);
    }
};

module.exports = { db, connectDB };
