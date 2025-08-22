import jwt from 'jsonwebtoken';

const postjobmiddleware = (allowedRoles) => {
    return (req, res, next) => {
        const token = req.header('Authentication')?.replace('Bearer ', '');
        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Access denied. No token provided.'
            });
        }
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded;

            if (allowedRoles && !allowedRoles.includes(req.user.role)) {
                return res.status(403).json({
                    success: false,
                    message: 'Access denied. You do not have the required permissions.'
                });
            }

            next();
        } catch (error) {
            console.error('Token verification error:', error);
            return res.status(400).json({
                success: false,
                message: 'Invalid token.'
            });
        }
    }
}

export default postjobmiddleware;