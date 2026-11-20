const { db } = require('../config/db');

// @desc    Get all jobs and internships
// @route   GET /api/jobs
const getJobs = (req, res) => {
    res.status(200).json({
        success: true,
        count: db.jobs.length,
        data: db.jobs
    });
};

// @desc    Apply for a job
// @route   POST /api/jobs/:id/apply
const applyJob = (req, res) => {
    const { name, email, resumeUrl } = req.body;
    const job = db.jobs.find(j => j.id === parseInt(req.params.id));

    if (!job) {
        return res.status(404).json({ success: false, message: 'Job not found' });
    }

    res.status(200).json({
        success: true,
        message: `Application submitted successfully for ${job.title} at ${job.company}!`
    });
};

module.exports = { getJobs, applyJob };
