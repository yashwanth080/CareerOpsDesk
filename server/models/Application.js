const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
    {
        company: {
            type: String,
            required: true,
            trim: true
        },
        role: {
            type: String,
            required: true,
            trim: true
        },
        location: {
            type: String,
            default: ''
        },
        salary: {
            type: String,
            default: ''
        },
        appliedDate: {
            type: Date,
            default: Date.now
        },
        jobLink: {
            type: String,
            default: ''
        },
        status: {
            type: String,
            enum: ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'],
            default: 'Applied'
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('Application', applicationSchema);