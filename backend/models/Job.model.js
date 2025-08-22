import mongoose from "mongoose";

const jobSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {

        type: String,
        required: true
    },
    company: {
        type: String,  // Fixed typo from 'tpe' to 'type'
        required: true
    },
    location: {  // Changed from 'Location' to 'location' for consistency
        type: String,
        required: true
    },
    salary: {
        type: Number,
        required: true
    },
    requirements: {
        type: String,
        required: true
    },
    stream: {
        type: String,   
        required: true
    },
    experience: {
        type: String,
        required: true
    },
    job_type: {
        type: String,
        required: true
    },
    position: {
        type: String,
        required: true
    },
    createdby: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true });

const Job = mongoose.model('Job', jobSchema);
export default Job;