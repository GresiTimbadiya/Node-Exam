const verifyRole = (...role) => {
    return (req, res, next) => {
        if (role.includes(req.user.role)) {
            next();
        } else {
            return res.json({ message: "You are not authorized...", status: 401 });
        }
    }
}

module.exports = verifyRole;