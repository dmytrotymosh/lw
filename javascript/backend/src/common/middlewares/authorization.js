const adminGuard = async (req, res, next) => {
  if (!req.user.is_admin) {
    return res.status(403).json({
      message: 'Forbidden'
    });
  }
  next();
};

export default adminGuard;