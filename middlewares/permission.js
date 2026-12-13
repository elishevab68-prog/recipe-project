const AppError = require('../utils/AppError');

const checkPermission = (allowedRoles) => {
    return (req, res, next) => {
        if (!req.userData || !allowedRoles.includes(req.userData.role)) {
            return next(new AppError('auth invalid', 403));
        }

        next();
    };
};

module.exports = checkPermission;