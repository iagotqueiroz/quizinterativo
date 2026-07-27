const router = require('express').Router();
const controller = require('../controllers/adminController');
const auth = require('../middlewares/authMiddleware');
const { loginLimiter } = require('../middlewares/rateLimitMiddleware');

router.post('/login', loginLimiter, controller.login);
router.get('/leads', auth, controller.list);
router.get('/leads/export', auth, controller.csv);
router.get('/leads/:id', auth, controller.get);
router.patch('/leads/:id/contacted', auth, controller.toggleContacted);
router.delete('/leads/:id', auth, controller.removeLead);

module.exports = router;
