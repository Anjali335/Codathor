const { db } = require('../config/db');

// @desc    Get all competitions
// @route   GET /api/competitions
const getCompetitions = (req, res) => {
    res.status(200).json({
        success: true,
        count: db.competitions.length,
        data: db.competitions
    });
};

// @desc    Get competition by ID
// @route   GET /api/competitions/:id
const getCompetitionById = (req, res) => {
    const competition = db.competitions.find(c => c.id === req.params.id);
    if (!competition) {
        return res.status(404).json({ success: false, message: 'Competition not found' });
    }
    res.status(200).json({ success: true, data: competition });
};

// @desc    Submit code solution for a competition
// @route   POST /api/competitions/:id/submit
const submitSolution = (req, res) => {
    const { code, language } = req.body;
    if (!code) {
        return res.status(400).json({ success: false, message: 'Code cannot be empty' });
    }

    res.status(200).json({
        success: true,
        message: 'Solution received and submitted for evaluation!',
        submissionId: `sub-${Date.now()}`,
        status: 'queued'
    });
};

module.exports = { getCompetitions, getCompetitionById, submitSolution };
