module.exports = (sequelize, DataTypes) => {
  const Datas = sequelize.define("datas", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    image: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    like: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    starText: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    credit: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    fakePrice: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    price: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    categoryId: {   // oldingi category ni categoryId ga o‘zgartiramiz
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "categories", // DB da categories jadvaliga ulanadi
        key: "id"
      }
    }
  });

  Datas.associate = (models) => {
    Datas.hasMany(models.liked, {
      foreignKey: "data_id",
      as: "liked",
    });
    Datas.hasMany(models.basket, {
      foreignKey: "data_id",
      as: "basket",
    });
    Datas.belongsTo(models.category, {
      foreignKey: "categoryId",   // to‘g‘rilandi
      as: "category",
    });
  };

  return Datas;
};
