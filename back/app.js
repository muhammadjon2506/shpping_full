const dotenv = require("dotenv");
dotenv.config(); // Eng birinchi yuklash kerak

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const sequelize = require("./config/database");
const datasRouter = require("./routes/datasRouter");
const slideRouter = require("./routes/slideRouter");
const loginRouter = require("./routes/loginRouter");
const likedRouter = require("./routes/likedRouter");
const basketRouter = require("./routes/basketRouter");
const categoryRouter = require("./routes/categoryRouter");
const errorHandler = require("./middleware/errorHandler");

const setupSwagger = require("./swagger/swagger");

const app = express();

app.use(helmet());
app.use(express.json({ limit: "10mb" }));


const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: process.env.NODE_ENV === 'production' ? 100 : 1000, 
  message: {
    error: "Juda ko'p so'rov yuborildi, keyinroq urinib ko'ring"
  }
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: process.env.NODE_ENV === 'production' ? 10 : 50, 
  message: {
    error: "Juda ko'p login urinishi, keyinroq urinib ko'ring"
  },
  skipSuccessfulRequests: true 
});

if (process.env.NODE_ENV === 'production') {
  app.use("/api", limiter);
}

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Server is running",
    timestamp: new Date().toISOString()
  });
});

app.use("/api", datasRouter);
app.use("/api", slideRouter);

if (process.env.NODE_ENV === 'production') {
  app.use("/api", authLimiter, loginRouter);
} else {
  app.use("/api", loginRouter);
}
app.use("/api", likedRouter);
app.use("/api", basketRouter);
app.use("/api", categoryRouter);

setupSwagger(app);


app.use(errorHandler);

const PORT = process.env.PORT || 3000;


const syncDatabase = async () => {
  try {
    if (process.env.NODE_ENV === "development") {
      await sequelize.sync({ alter: false }); 
      console.log(" Database synced successfully (development mode)");
    } else {
      
      await sequelize.authenticate();
      console.log(" Database connection verified");
    }
  } catch (error) {
    console.error("Database error:", error.message);
    console.log("Make sure database is properly configured");
    process.exit(1);
  }
};

syncDatabase().then(() => {
  app.listen(PORT, () => {
    console.log("Server is running!");
    console.log(`Port: ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/health`);
    console.log(`API docs: http://localhost:${PORT}/api-docs`);
    console.log("=".repeat(50));
  });
});
