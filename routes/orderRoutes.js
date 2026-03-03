const router = require("express").Router();
const Order = require("../models/Order");

// GET all orders
router.get("/", async (req, res) => {
    try {
        const orders = await Order.find();
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Place Order
router.post("/", async (req, res) => {
    const newOrder = new Order(req.body);
    await newOrder.save();
    res.json({ message: "Order placed successfully!" });
});

module.exports = router;