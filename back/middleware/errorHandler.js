const errorHandler = (err, req, res, next) => {
  console.error("Error:", err);

  // Sequelize validation error
  if (err.name === "SequelizeValidationError") {
    const errors = err.errors.map(error => ({
      field: error.path,
      message: error.message
    }));
    return res.status(400).json({
      error: "Validation xatosi",
      details: errors
    });
  }

  // Sequelize unique constraint error
  if (err.name === "SequelizeUniqueConstraintError") {
    return res.status(400).json({
      error: "Bu ma'lumot allaqachon mavjud",
      field: err.errors[0].path
    });
  }

  // Sequelize foreign key constraint error
  if (err.name === "SequelizeForeignKeyConstraintError") {
    return res.status(400).json({
      error: "Bog'liq ma'lumot topilmadi"
    });
  }

  // JWT error
  if (err.name === "JsonWebTokenError") {
    return res.status(401).json({
      error: "Noto'g'ri token"
    });
  }

  if (err.name === "TokenExpiredError") {
    return res.status(401).json({
      error: "Token muddati tugagan"
    });
  }

  // Default error
  res.status(err.status || 500).json({
    error: err.message || "Ichki server xatosi",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack })
  });
};

module.exports = errorHandler;
