import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.model.js';
import cloudinary from '../utilities/cloudinary.js'; // Import cloudinary for image uploads

export const registerUser = async (req, res) => {
    try {
        const { fullname, email, password, phoneNumber, role } = req.body;
        
        // Validate input
        if (!fullname || !email || !password || !role) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required: fullname, email, password, role'
            });
            
        }
    
        // Check if user exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'User already exists'
            });
  
}
        const uploadResult = await cloudinary.uploader.upload(req.file.path, {
            folder: 'profile_pictures', // Specify the folder in Cloudinary
            resource_type: 'image' // Specify the resource type
        });



        // Hash password and create user
        const hashedPassword = await bcrypt.hash(password, 10);
        await User.create({
            fullname,
            email,
            phoneNumber: phoneNumber || null,
            password: hashedPassword,
            role,
            avatar: uploadResult.secure_url
        });

        return res.status(201).json({
            success: true,
            message: 'User registered successfully'
        });

    } catch(error) {
        console.error('Registration error:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

// Changed from 'loginUser'
export const loginUser = async (req, res) => {
    try { 
        const { email, password, role } = req.body;
        
        // Validate input
        if (!email || !password || !role) {
            return res.status(400).json({
                success: false,
                message: 'Email, password and role are required'
            });
        }

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Validate password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Validate role
        if (user.role !== role) {
            return res.status(400).json({
                success: false,
                message: 'No account exists with this role'
            });
        }

        // Create JWT token
        const token = jwt.sign(
            { userId: user._id, role: user.role },
            process.env.JWT_SECRET || 'your_fallback_secret_key',
            { expiresIn: '1d' }
        );

        // Prepare user data without password
        const userData = {
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role
        };

        // Set cookie and send response
        return res
            .cookie('token', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                maxAge: 24 * 60 * 60 * 1000 // 1 day
            })
            .status(200)
            .json({
                success: true,
                message: `Welcome back ${user.fullname}`,
                user: userData,
                token: token // Also sending token in response for flexibility
            });
    
    } catch (error) {
        console.error('Login error:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

export const example  = (req, res) => {
    const get = "get operation is working"
    res.status(200).send(get)
}

export const logoutUser = (req, res) => {
    try {
        return res.status(200).cookie('token', '',{
            maxAge: 0,
            httpOnly: true,
            sameSite: 'strict',
            secure: process.env.NODE_ENV === 'production'
        }).json({
            message: 'Logged out successfully.',
            success: true
        })
    }catch (error) {
        console.error('Logout error:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }
}   

