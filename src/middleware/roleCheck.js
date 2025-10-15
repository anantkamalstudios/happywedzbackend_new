module.exports = function (requiredRoles = []) {
    return (req, res, next) => {
        if (!req.user) return res.status(401).json({ message: 'Missing user' });
        if (requiredRoles.length && !requiredRoles.includes(req.user.role)) {
            return res.status(403).json({ message: 'Forbidden: insufficient role' });
        }
        next();
    };
};
