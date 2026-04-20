const express = require("express");
const cors = require("cors");
const app = express();
const productRoutes = require("./src/routes/productRoutes");

app.use(express.json());
app.use(cors());

// Root route
app.get("/", (req, res) => {
    res.send("Welcome to Product API");
});

// Product routes
app.use("/products", productRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));