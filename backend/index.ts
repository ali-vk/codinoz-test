const express = require('express');
const app = express();
const port = 3000;

const { Product, Order } = require('./models')

const cors = require('cors');
app.use(cors());

app.use(express.json());

app.get('/products', async (req: any, res: any) => {
  try {
    const products = await Product.findAll();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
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
app.get('/orders', async (req: any, res:) => {
  try {
    const orders = await Order.findAll();
    res.status(200).json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

app.listen(port, () => console.log(`Server listening on port ${port}`));
