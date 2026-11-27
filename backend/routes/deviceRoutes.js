
import express from 'express';

import {
    registerDevice,
    getMyDevices,
    updateDeviceStatus
} from '../controllers/deviceController.js';

import protect from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', protect, registerDevice);
router.get('/my-devices', protect, getMyDevices);
router.patch('/:deviceId/status', protect, updateDeviceStatus);

export default router;
