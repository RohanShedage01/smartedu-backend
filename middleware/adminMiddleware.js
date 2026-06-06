// Middleware to check if user is admin
exports.isAdmin = (req, res, next) => {
  try {
    if (req.user && req.user.role === 'admin') {
      next();
    } else {
      return res.status(403).json({ error: 'Admin access required' });
    }
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

// Middleware to check if user is moderator
exports.isModerator = (req, res, next) => {
  try {
    if (req.user && (req.user.role === 'admin' || req.user.role === 'moderator')) {
      next();
    } else {
      return res.status(403).json({ error: 'Moderator access required' });
    }
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
