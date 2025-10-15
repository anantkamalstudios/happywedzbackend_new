const router = require('express').Router();
const authMiddleware = require('../middleware/authenticate');
const ctrl = require('../controllers/bookingController');

router.get('/user/:userId', authMiddleware(['user', 'admin']), ctrl.listUserBookings);
router.get('/vendor/:vendorId', authMiddleware(['vendor', 'admin']), ctrl.listVendorBookings);
router.post('/:bookingId/pay', authMiddleware(['user']), ctrl.payBooking);

module.exports = router;
