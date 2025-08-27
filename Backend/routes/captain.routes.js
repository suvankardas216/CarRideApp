const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const captainController = require('../controllers/captain.controller');
const authMiddleware = require('../middlewares/auth.middleware');

router.post('/register', [
    body('email')
        .isEmail()
        .withMessage('Ivalid email'),

    body('fullname.firstname')
        .isLength({ min: 3 })
        .withMessage('First name should be at least 3 characters long'),

    body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long'),

    body('vehicle.color')
        .isLength({ min: 3 })
        .withMessage('Vehicle color should be at least 3 characters long'),

    body('vehicle.plate')
        .isLength({ min: 3 })
        .withMessage('Vehicle plate should be at least 3 characters long'),

    body('vehicle.capacity')
        .isLength({ min: 1 })
        .withMessage('Vehicle capacity should be at least 1'),

    body('vehicle.vehicleType')
        .isIn(['car', 'bike', 'auto'])
        .withMessage('Invalid vehicle type'),
],
    captainController.registerCaptain
)

router.post('/login', [
    body('email')
        .isEmail()
        .withMessage('Invalid email'),

    body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long')
],
    captainController.loginCaptain
)

router.get('/profile',authMiddleware.authCaptain , captainController.getCaptainProfile);


router.get('/logout', authMiddleware.authCaptain, captainController.logoutCaptain);

module.exports = router;