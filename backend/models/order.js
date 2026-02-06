'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Order extends Model {
    static associate(models) {
      Order.hasMany(models.OrderItem, {
        foreignKey: 'orderId',
        as: 'items'
      });
    }
  }

  Order.init(
    {
      status: DataTypes.STRING,
      totalAmount: DataTypes.FLOAT
    },
    {
      sequelize,
      modelName: 'Order'
    }
  );

  return Order;
};
