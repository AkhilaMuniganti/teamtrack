const roleMiddleware = (role) => {
  return (req, res, next) => {

    // check user role from token
    if (req.user.role !== role) {
      return res.status(403).json({
        message: "Access denied: only " + role + " allowed"
      });
    }

    next();
  };
};

module.exports = roleMiddleware;