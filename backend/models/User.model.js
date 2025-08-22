import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    fullname: { 
        type: String,
        required: true 
    },
    email: {
        type: String, 
        required: true, 
        unique: true 
    },
    password: { 
        type: String, 
        required: true 
    },
    phoneNumber: String,
    role: { 
        type: String, 
        required: true 
    },
    avatar:{
        type: String,
        default: '',
        required: false

    }
    
}, { timestamps: true });

export default mongoose.model('User', userSchema);