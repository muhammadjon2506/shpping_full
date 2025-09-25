const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    
    const token = req.header("Authorization")?.replace("Bearer ", "");
    
    if (!token) {
      return res.status(401).json({ 
        error: "Token kiritilmagan. Autentifikatsiya kerak." 
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "fallback_secret_key");
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({ 
        error: "Noto'g'ri token" 
      });
    } else if (error.name === "TokenExpiredError") {
      return res.status(401).json({ 
        error: "Token muddati tugagan" 
      });
    } else {
      return res.status(500).json({ 
        error: "Server xatosi" 
      });
    }
  }
};

module.exports = authMiddleware;
