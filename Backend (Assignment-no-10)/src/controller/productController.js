// Static in-memory data
let products = [
    { id: 1, title: "Product 1", price: 100, description: "Description 1", thumbnail: "https://via.placeholder.com/300" },
    { id: 2, title: "Product 2", price: 200, description: "Description 2", thumbnail: "https://via.placeholder.com/300" }
];

// Get all products
const getAllProducts = (req, res) => {
    res.json(products);
};

// Get single product by ID
const getProductById = (req, res) => {
    const id = parseInt(req.params.id);
    const product = products.find(p => p.id === id);
    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
};

// Create a new product
const createProduct = (req, res) => {
    const { title, price, description, thumbnail } = req.body;
    if (!title || price === undefined || price === null) {
        return res.status(400).json({ message: "Title and price are required" });
    }
    const newProduct = {
        id: products.length ? products[products.length - 1].id + 1 : 1,
        title,
        price: parseFloat(price) || 0,
        description: description || "",
        thumbnail: thumbnail || "https://via.placeholder.com/300"
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
};

// Update existing product
const updateProduct = (req, res) => {
    const id = parseInt(req.params.id);
    const product = products.find(p => p.id === id);
    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    const { title, price, description, thumbnail } = req.body;
    if (title !== undefined) product.title = title;
    if (price !== undefined && price !== null) product.price = parseFloat(price) || 0;
    if (description !== undefined) product.description = description;
    if (thumbnail !== undefined) product.thumbnail = thumbnail;

    res.json(product);
};

// Delete product
const deleteProduct = (req, res) => {
    const id = parseInt(req.params.id);
    const index = products.findIndex(p => p.id === id);
    if (index === -1) {
        return res.status(404).json({ message: "Product not found" });
    }
    const deletedProduct = products.splice(index, 1);
    res.json(deletedProduct[0]);
};

// Export controllers
module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};