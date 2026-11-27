
import Device from '../models/Device.js';

// Register a device
export const registerDevice = async (req, res) => {
    try {
        const {
            deviceName,
            platform,
            deviceIdentifier,
            consentGiven
        } = req.body;

        if (!deviceName || !platform || !deviceIdentifier) {
            return res.status(400).json({
                message: 'Please provide all device details'
            });
        }

        if (!['android', 'ios'].includes(platform)) {
            return res.status(400).json({
                message: 'Platform must be android or ios'
            });
        }

        if (consentGiven !== true) {
            return res.status(400).json({
                message: 'Device owner consent is required'
            });
        }

        const device = await Device.create({
            owner: req.user._id,
            deviceName,
            platform,
            deviceIdentifier,
            consentGiven: true,
            consentDate: new Date()
        });

        return res.status(201).json({
            message: 'Device registered successfully',
            device
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'This device is already registered'
            });
        }

        console.error('Device registration error:', error);

        return res.status(500).json({
            message: 'Device registration failed'
        });
    }
};

// Get devices belonging to the logged-in user
export const getMyDevices = async (req, res) => {
    try {
        const devices = await Device.find({
            owner: req.user._id
        });

        return res.status(200).json({
            count: devices.length,
            devices
        });

    } catch (error) {
        console.error('Get devices error:', error);

        return res.status(500).json({
            message: 'Could not retrieve devices'
        });
    }
};

// Update device status
export const updateDeviceStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const { deviceId } = req.params;

        const allowedStatuses = ['active', 'inactive', 'lost'];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: 'Status must be active, inactive or lost'
            });
        }

        const device = await Device.findOne({
            _id: deviceId,
            owner: req.user._id
        });

        if (!device) {
            return res.status(404).json({
                message: 'Device not found in your account'
            });
        }

        device.status = status;
        await device.save();

        return res.status(200).json({
            message: 'Device status updated successfully',
            device
        });

    } catch (error) {
        console.error('Update device status error:', error);

        return res.status(500).json({
            message: 'Could not update device status'
        });
    }
};
