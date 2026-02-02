const mongoose = require('mongoose');

const requirementSchema = new mongoose.Schema({
    // Common event fields
    eventName: {
        type: String,
        required: [true, 'Event name is required'],
        trim: true
    },
    eventType: {
        type: String,
        required: [true, 'Event type is required'],
        enum: ['wedding', 'corporate', 'birthday', 'concert', 'conference', 'festival', 'private_party', 'other']
    },
    eventDate: {
        type: Date,
        required: [true, 'Event date is required']
    },
    eventEndDate: {
        type: Date,
        default: null
    },
    location: {
        type: String,
        required: [true, 'Location is required'],
        trim: true
    },
    venue: {
        type: String,
        trim: true,
        default: ''
    },

    // Categorization - determines which details are relevant
    hireType: {
        type: String,
        required: [true, 'Hire type is required'],
        enum: ['planner', 'performer', 'crew']
    },

    // Event Planner specific details
    plannerDetails: {
        budget: {
            type: Number,
            min: 0
        },
        guestCount: {
            type: Number,
            min: 1
        },
        specialRequirements: {
            type: String,
            trim: true
        }
    },

    // Performer specific details
    performerDetails: {
        performerType: {
            type: String,
            enum: ['dj', 'band', 'singer', 'dancer', 'comedian', 'magician', 'other']
        },
        duration: {
            type: Number,
            min: 0
        },
        equipment: {
            type: String,
            trim: true
        }
    },

    // Crew specific details
    crewDetails: {
        crewType: {
            type: String,
            enum: ['security', 'catering', 'av_tech', 'decoration', 'photography', 'cleaning', 'other']
        },
        crewSize: {
            type: Number,
            min: 1
        },
        shiftDuration: {
            type: Number,
            min: 0
        }
    }
}, {
    timestamps: true
});

// Index for efficient querying by hire type
requirementSchema.index({ hireType: 1 });
requirementSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Requirement', requirementSchema);
