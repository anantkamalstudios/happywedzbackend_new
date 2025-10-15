const express = require('express');
const router = express.Router();
const ensureAuth = require('../middleware/authenticate');
const dashboard = require('../controllers/dashboardController');

router.get('/overview', ensureAuth, dashboard.getOverview);
router.post('/checklist/:id/toggle', ensureAuth, dashboard.toggleChecklist);
router.post('/guests', ensureAuth, dashboard.addGuest);

module.exports = router;
