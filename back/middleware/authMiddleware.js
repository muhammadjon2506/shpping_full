const jwt = require("jsonwebtoken");
const { Login } = require("../models");

// JWT token tekshirish middleware
exports.authenticateToken = async (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // "Bearer TOKEN"

  if (!token) {
    return res.status(401).json({ error: "Token talab qilinadi" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "fallback_secret_key");
    
    // Foydalanuvchini database dan tekshirish
    const user = await Login.findByPk(decoded.id);
    if (!user) {
      return res.status(401).json({ error: "Foydalanuvchi topilmadi" });
    }

    req.user = user; // Foydalanuvchi ma'lumotlarini request ga qo'shish
    next();
  } catch (error) {
    return res.status(403).json({ error: "Token noto'g'ri yoki muddati o'tgan" });
  }
};

// Ixtiyoriy token tekshirish (optional)
exports.optionalAuth = async (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "fallback_secret_key");
      const user = await Login.findByPk(decoded.id);
      req.user = user;
    } catch (error) {
      // Token noto'g'ri bo'lsa ham davom ettiramiz
      req.user = null;
    }
  } else {
    req.user = null;
  }
  
  next();
};
