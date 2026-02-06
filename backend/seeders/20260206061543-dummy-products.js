"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
     */

    return queryInterface.bulkInsert(
      "Products",
      [
        {
          name: "Double Bacon Burger",
          price: 13.5,
          stock: 45,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Veggie Garden Wrap",
          price: 8.95,
          stock: 60,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Spicy Zinger Burger",
          price: 10.5,
          stock: 40,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Onion Ring Bucket",
          price: 5.5,
          stock: 80,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Grilled Chicken Caesar",
          price: 11.25,
          stock: 25,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Sweet Potato Fries",
          price: 4.75,
          stock: 90,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Mozzarella Sticks",
          price: 7.99,
          stock: 55,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Mushroom Swiss Burger",
          price: 12.5,
          stock: 35,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Buffalo Shrimp Po Boy",
          price: 14.0,
          stock: 20,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Classic Vanilla Shake",
          price: 4.5,
          stock: 100,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Chocolate Fudge Brownie",
          price: 6.25,
          stock: 40,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Honey Mustard Slaw",
          price: 3.0,
          stock: 120,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Pulled Pork Slider",
          price: 9.5,
          stock: 50,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Fish and Chips Basket",
          price: 13.99,
          stock: 30,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Iced Lemon Tea",
          price: 2.75,
          stock: 150,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
    return queryInterface.bulkDelete("Products", null, {});
  },
};
