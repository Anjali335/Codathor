const express = require('express');
const router = express.Router();
const { getJobs, applyJob } = require('../controllers/job.controller');

router.get('/', getJobs);
router.post('/:id/apply', applyJob);

module.exports = router;
