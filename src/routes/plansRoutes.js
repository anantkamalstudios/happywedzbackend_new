const router = require('express').Router();
const authMiddleware = require('../middleware/authenticate');
const ctrl = require('../controllers/planController');

router.post('/:requestId', authMiddleware(['vendor']), ctrl.createPlan);
router.get('/:requestId/list', authMiddleware(['user', 'vendor', 'admin']), ctrl.listPlans);
router.post('/:planId/select', authMiddleware(['user']), ctrl.selectPlan);

module.exports = router;
