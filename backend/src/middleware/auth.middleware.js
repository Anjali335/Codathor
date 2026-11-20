// Authentication Middleware

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            success: false,
            message: 'Access denied. No token provided.'
        });
    }

    const token = authHeader.split(' ')[1];

    // Simple validation (can be replaced with jwt.verify in production)
    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Invalid or missing authentication token.'
        });
    }

    // Attach mock verified user to request
    req.user = { id: 1, email: 'user@codathor.com', role: 'user' };
    next();
};

module.exports = authMiddleware;
