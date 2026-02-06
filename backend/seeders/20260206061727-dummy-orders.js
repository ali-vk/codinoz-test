'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */
       return queryInterface.bulkInsert('Orders', [
      {
        productId: 1,      // Links to 'Classic Cheeseburger'
        quantity: 2,
        total: 19.98,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        productId: 2,      // Links to 'Crispy French Fries'
        quantity: 1,
        total: 3.50,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
    return queryInterface.bulkDelete('Orders', null, {});
  }
};
