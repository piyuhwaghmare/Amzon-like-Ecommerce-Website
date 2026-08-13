import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please enter your name']
    },
    email: {
        type: String,
        required: [true, 'Please enter your email'],
        unique: true,
        trim: true,
        match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'Please add a valid email'
        ]
    },
    password: {
        type: String,
        required: [false, 'Please enter your password'],
        minLength: [6, "Password must be at least 6 characters"]
    },
    cartData: {
        type: Object,
        default: {}
    },
    role: {
        type: String,
        enum: ['customer', 'admin'],
        default: 'customer'
    },
    address: {
        type: String,
        default: ""
    },
    phone: {
        type: String,
        default: "+91"
    }
}, {
    timestamps: true
});

export default mongoose.model('User', userSchema);