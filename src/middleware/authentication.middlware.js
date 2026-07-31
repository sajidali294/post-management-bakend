const jwt = require("jsonwebtoken");

const authentication = (req, res, next) => {
  try {
    const headers = req.headers.authorization;

    if (!headers) {
      res.status(500).json({
        success: false,
        message: "Access Denied!!",
      });
    }
    const token = headers.split(" ")[1]
        
    const decode = jwt.verify(token,process.env.JWT_SECRET_KEY);
    // console.log("header user", decode);
    req.user = decode;
    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Expire token",
    });
  }
};

module.exports = authentication;
