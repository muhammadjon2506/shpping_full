// const { Login } = require("../models");
// const { validateLogin } = require("../validations/loginValidation");
// const bcrypt = require("bcrypt");
// const jwt = require("jsonwebtoken");

// exports.createLoginType = async (req, res) => {
//   const { error } = validateLogin(req.body);
//   if (error) return res.status(400).send(error.details[0].message);

//   try {
//     // Parolni hash qilish
//     const saltRounds = 10;
//     const hashedPassword = await bcrypt.hash(req.body.password, saltRounds);
    
//     const loginData = {
//       ...req.body,
//       password: hashedPassword
//     };
    
//     const login = await Login.create(loginData);
//     res.status(201).send(login);
//   } catch (error) {
//     res.status(500).send(error);
//   }
// };

// exports.getLoginType = async (req, res) => {
//   try {
//     const logins = await Login.findAll();
//     res.status(200).send(logins);
//   } catch (error) {
//     res.status(500).send(error);
//   }
// };

// exports.getLoginTypeById = async (req, res) => {
//   try {
//     const logins = await Login.findByPk(req.params.id, {
//       include: [
//         {
//           model: require("../models").Basket,
//           as: "baskets",
//         },
//         {
//           model: require("../models").Liked,
//           as: "liked",
//         },
//       ],
//     });
//     if (!logins) return res.status(404).send("logins not found");
//     res.status(200).send(logins);
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// };

// exports.updateLoginType = async (req, res) => {
//   const { error } = validateLogin(req.body);
//   if (error) return res.status(400).send(error.details[0].message);
//   try {
//     const logins = await Login.findByPk(req.params.id);
//     if (!logins) return res.status(404).send("logins not found");
//     await logins.update(req.body);
//     res.status(200).send(logins);
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// };

// exports.deleteLoginType = async (req, res) => {
//   try {
//     const logins = await Login.findByPk(req.params.id);
//     if (!logins) return res.status(404).send("logins not found");
//     const distristLogin = logins.toJSON();

//     await logins.destroy();
//     res.status(204).send(distristLogin);
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// };

// // Login funksiyasi
// exports.loginUser = async (req, res) => {
//   const { email, password } = req.body;
  
//   if (!email || !password) {
//     return res.status(400).json({ error: "Email va parol kiritilishi shart" });
//   }

//   try {
//     // Foydalanuvchini topish
//     const user = await Login.findOne({ where: { email } });
//     if (!user) {
//       return res.status(401).json({ error: "Email yoki parol noto'g'ri" });
//     }

//     // Parolni tekshirish
//     const isPasswordValid = await bcrypt.compare(password, user.password);
//     if (!isPasswordValid) {
//       return res.status(401).json({ error: "Email yoki parol noto'g'ri" });
//     }

//     // JWT token yaratish
//     const token = jwt.sign(
//       { 
//         id: user.id, 
//         email: user.email 
//       },
//       process.env.JWT_SECRET || "fallback_secret_key",
//       { expiresIn: process.env.JWT_EXPIRES_IN || "24h" }
//     );

//     // Muvaffaqiyatli login
//     res.status(200).json({
//       message: "Muvaffaqiyatli kirildi",
//       token: token,
//       user: {
//         id: user.id,
//         email: user.email,
//         name: user.name,
//         lastName: user.lastName
//       }
//     });
//   } catch (error) {
//     res.status(500).json({ error: "Server xatosi" });
//   }
// };

const { Login } = require("../models");
const { validateLogin } = require("../validations/loginValidation");
const jwt = require("jsonwebtoken");

// ✅ Signup / create login
exports.createLoginType = async (req, res) => {
  const { error } = validateLogin(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    // Oddiy parol saqlaymiz (hash qilmaymiz)
    const login = await Login.create(req.body);
    res.status(201).send(login);
  } catch (error) {
    res.status(500).send(error);
  }
};

// ✅ Get all logins
exports.getLoginType = async (req, res) => {
  try {
    const logins = await Login.findAll();
    res.status(200).send(logins);
  } catch (error) {
    res.status(500).send(error);
  }
};

// ✅ Get login by ID
exports.getLoginTypeById = async (req, res) => {
  try {
    const logins = await Login.findByPk(req.params.id, {
      include: [
        { model: require("../models").Basket, as: "baskets" },
        { model: require("../models").Liked, as: "liked" },
      ],
    });
    if (!logins) return res.status(404).send("logins not found");
    res.status(200).send(logins);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// ✅ Update login
exports.updateLoginType = async (req, res) => {
  const { error } = validateLogin(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const logins = await Login.findByPk(req.params.id);
    if (!logins) return res.status(404).send("logins not found");
    await logins.update(req.body);
    res.status(200).send(logins);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// ✅ Delete login
exports.deleteLoginType = async (req, res) => {
  try {
    const logins = await Login.findByPk(req.params.id);
    if (!logins) return res.status(404).send("logins not found");
    const distristLogin = logins.toJSON();

    await logins.destroy();
    res.status(204).send(distristLogin);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// ✅ Login user
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email va parol kiritilishi shart" });
  }

  try {
    const user = await Login.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: "Email yoki parol noto'g'ri" });
    }

    // Oddiy tekshiruv (hashsiz)
    if (user.password !== password) {
      return res.status(401).json({ error: "Email yoki parol noto'g'ri" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET || "fallback_secret_key",
      { expiresIn: process.env.JWT_EXPIRES_IN || "24h" }
    );

    res.status(200).json({
      message: "Muvaffaqiyatli kirildi",
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        lastName: user.lastName,
      },
    });
  } catch (error) {
    res.status(500).json({ error: "Server xatosi" });
  }
};

// ✅ Get current user by token
exports.getCurrentUser = async (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: "Token topilmadi" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "fallback_secret_key");
    const user = await Login.findByPk(decoded.id);
    
    if (!user) {
      return res.status(404).json({ error: "Foydalanuvchi topilmadi" });
    }

    res.status(200).json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        lastName: user.lastName,
      }
    });
  } catch (error) {
    res.status(401).json({ error: "Token noto'g'ri" });
  }
};
