import jwt from 'jsonwebtoken';

export const authenticateToken = (req, res, next) => {
    try {
        // Read the Authorization header
        const authHeader = req.headers.authorization;

        // Check whether token is provided
        if (!authHeader) {
            return res.status(401).json({
                success: false,
                message: 'Access denied. Token is required.'
            });
        }

        // Extract token from Bearer <token>
        const [scheme, token] = authHeader.split(' ');

        if (scheme !== 'Bearer' || !token) {
            return res.status(401).json({
                success: false,
                message: 'Invalid authorization format.'
            });
        }

        // Verify JWT token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Validate the expected user ID in the payload
        if (!decoded || typeof decoded.userId !== 'number') {
            return res.status(401).json({
                success: false,
                message: 'Invalid token payload.'
            });
        }

        // Store authenticated user's information in request
        req.user = {
            userId: decoded.userId
        };

        // Continue to the next middleware or controller
        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired token.'
        });
    }
};