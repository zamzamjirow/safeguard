
import mongoose from 'mongoose';

const deviceSchema = new mongoose.Schema(
    {
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },

        deviceName: {
            type: String,
            required: true,
            trim: true
        },

        platform: {
            type: String,
            enum: ['android', 'ios'],
            required: true
        },

        deviceIdentifier: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        status: {
            type: String,
            enum: ['active', 'inactive', 'lost'],
            default: 'active'
        },

        consentGiven: {
            type: Boolean,
            required: true,
            default: false
        },

        consentDate: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
);

const Device = mongoose.model('Device', deviceSchema);

export default Device;
