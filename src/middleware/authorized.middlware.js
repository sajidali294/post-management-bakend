const authorized = (req, res, next) => {
  try {
    if (req.user.role === "admin") {
      next();
    } else {
      res.status(500).json({
        success: false,
        message: "Permission Denied",
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Permission Denied",
    });
  }
};

module.exports = authorized;
