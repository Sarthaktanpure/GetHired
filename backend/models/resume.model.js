const mongoose = require("mongoose");
const resumeSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },

    title: {
        type: String,
        default: "My Resume"
    },

    personalInfo: {
        fullName: String,
        email: String,
        phone: String,
        address: String,
        linkedin: String,
        github: String,
        portfolio: String
    },

    summary: {
        type: String
    },

    education: [{
        college: String,
        degree: String,
        branch: String,
        cgpa: String,
        startYear: String,
        endYear: String
    }],

    experience: [{
        company: String,
        position: String,
        description: String,
        startDate: String,
        endDate: String
    }],

    projects: [{
        name: String,
        technologies: [String],
        description: String,
        link: String
    }],

    skills: [String],

    certifications: [{
        name: String,
        organization: String,
        year: String
    }],

    achievements: [String],

    template: {
        type: String,
        default: "modern"
    },
    pdfUrl: {
        type: String,
        required: true
    },
    cloudinaryPublicId: {
        type: String,
        required: true
    },
    jobDescription: {
        type: String,
    }
}, { timestamps: true });

const Resume = mongoose.model("Resume", resumeSchema);

module.exports = Resume;
