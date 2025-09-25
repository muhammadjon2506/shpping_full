const { Basket, Datas, Login } = require("../models");
const { validateBasket } = require("../validations/basketValidation");

exports.creatBasketype = async (req, res) => {
  const { error } = validateBasket(req.body);

  if (error) {
    console.error("Validation xatosi:", error.details[0].message);
    return res.status(400).json({ error: error.details[0].message });
  }

  try {
    // User ID ni request dan yoki token dan olish
    const userId = req.user ? req.user.id : req.body.user_id;
    
    // Avval bunday item bor yo'qligini tekshiramiz
    const existingItem = await Basket.findOne({
      where: {
        data_id: req.body.data_id,
        user_id: userId
      }
    });

    if (existingItem) {
      return res.status(400).json({ error: "Bu mahsulot allaqachon savatchada mavjud" });
    }

    const basketData = {
      ...req.body,
      user_id: userId
    };

    const newBasket = await Basket.create(basketData);
    
    // Ma'lumotlarni product bilan qaytarish
    const basketWithProduct = await Basket.findByPk(newBasket.id, {
      include: [{ model: Datas, as: "datas" }]
    });
    
    res.status(201).json(basketWithProduct);
  } catch (error) {
    console.error("Error creating basket:", error);
    res.status(500).json({ error: "Ichki server xatosi" });
  }
};

exports.getBasketType = async (req, res) => {
  try {
    // User ID ni token dan yoki query dan olish
    const userId = req.user ? req.user.id : req.query.user_id;
    
    // Agar user_id yo'q bo'lsa, barcha basket itemlarni qaytarish (test uchun)
    let whereCondition = {};
    if (userId) {
      whereCondition.user_id = userId;
    }

    const basket = await Basket.findAll({
      where: whereCondition,
      include: [{
        model: Datas,
        as: "datas"
      }, {
        model: Login,
        as: "login"
      }]
    });
    
    res.status(200).json(basket);
  } catch (error) {
    console.error("Error fetching basket:", error);
    res.status(500).json({ error: "Server xatosi" });
  }
};

exports.getBasketTypeById = async (req, res) => {
  try {
    const basket = await Basket.findByPk(req.params.id, {
      include: [
        {
          model: Datas,
          as: "datas",
        },
        {
          model: Login,
          as: "login",
        },
      ],
    });
    if (!basket) return res.status(404).send("basket not found");
    res.status(200).send(basket);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateBasketType = async (req, res) => {
  const { error } = validateBasket(req.body);
  if (error) return res.status(400).send(error.details[0].message);
  try {
    const basket = await Basket.findByPk(req.params.id);
    if (!basket) return res.status(404).send("basket not found");
    await basket.update(req.body);
    res.status(200).send(basket);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.deleteBasketType = async (req, res) => {
  try {
    const { id } = req.params;

    console.log("Kelgan ID:", id); // Debug uchun

    const basketItem = await Basket.findByPk(id); // ID bo‘yicha qidiring

    if (!basketItem) {
      return res
        .status(404)
        .json({ message: "Savatda bunday mahsulot topilmadi" });
    }

    await basketItem.destroy();
    return res.status(204).send();
  } catch (error) {
    console.error("Basket o'chirishda xato:", error);
    return res.status(500).json({ message: "Server xatosi" });
  }
};

