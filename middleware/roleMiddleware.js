// Check if user is logged in
const isLoggedIn = (req, res, next) => {
    if (!req.session.userId) {
        return res.status(401).json({ error: "You must be logged in." });
    }
    next();
};

// Check if user has one of the allowed roles
const hasRole = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.session.userRole)) {
            return res.status(403).json({ error: "Access denied. Insufficient permissions." });
        }
        next();
    };
};

module.exports = { isLoggedIn, hasRole };