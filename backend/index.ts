const express = require("express");
const app = express();
const port = 3000;

const { Product, Order, OrderItem, sequelize } = require("./models");

const cors = require("cors");
app.use(cors());

app.use(express.json());

app.get("/products", async (req: any, res: any) => {
  try {
    const products = await Product.findAll();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// app.get('/orders', async (req, res) => {
//   try {
//     const orders = await Order.findAll({
//       include: [{ model: Product }] // This uses the link (association) you created
//     });
//     res.status(200).json(orders);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: 'Failed to fetch orders' });
//   }
// });
app.get("/orders", async (req: any, res: any) => {
  try {
    const orders = await Order.findAll();
    res.status(200).json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

// app.post('/orders', async (req: any, res: any) => {
//   const { items } = req.body;

//   if (!items || items.length === 0) {
//     return res.status(400).json({ error: 'Cart is empty' });
//   }

//   const totalAmount = items.reduce(
//     (sum, i) => sum + i.quantity * i.unitPrice,
//     0
//   );

//   const transaction = await sequelize.transaction();

//   try {
//     // 1️⃣ Create Order
//     const order = await Order.create(
//       { totalAmount },
//       { transaction }
//     );

//     // 2️⃣ Create OrderItems
//     const orderItems = items.map(item => ({
//       orderId: order.id,
//       productId: item.productId,
//       quantity: item.quantity,
//       unitPrice: item.unitPrice
//     }));

//     await OrderItem.bulkCreate(orderItems, { transaction });

//     await transaction.commit();

//     res.status(201).json({
//       message: 'Order saved',
//       orderId: order.id
//     });

//   } catch (err) {
//     await transaction.rollback();
//     console.error(err);
//     res.status(500).json({ error: 'Failed to save order' });
//   }
// });

app.post('/orders', async (req, res) => {
  const t = await sequelize.transaction();

  try {
    const { items } = req.body;

    const totalAmount = items.reduce(
      (sum, i) => sum + i.quantity * i.unitPrice,
      0
    );

    const order = await Order.create(
      { status: 'NEW', totalAmount },
      { transaction: t }
    );

    const orderItems = items.map(i => ({
      orderId: order.id,
      productId: i.productId,
      quantity: i.quantity,
      unitPrice: i.unitPrice
    }));

    await OrderItem.bulkCreate(orderItems, { transaction: t });

    await t.commit();
    res.json({ success: true, orderId: order.id });

  } catch (err) {
    await t.rollback();
    console.error(err);
    res.status(500).json({ error: 'Order failed' });
  }
});


app.listen(port, () => console.log(`Server listening on port ${port}`));
