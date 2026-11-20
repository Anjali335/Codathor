const express = require('express');
const router = express.Router();
const { getCompetitions, getCompetitionById, submitSolution } = require('../controllers/competition.controller');

router.get('/', getCompetitions);
router.get('/:id', getCompetitionById);
router.post('/:id/submit', submitSolution);

module.exports = router;
