# Assignment 11: Full-Stack Product Management System

A complete full-stack web application that demonstrates the integration of a React frontend with a Node.js/Express backend API.

## 🚀 Features

### Frontend (React)
- **Product Listing**: Display all products in a responsive grid
- **Add Product**: Form to create new products with title, price, description, and image
- **Edit Product**: Update existing product information
- **Delete Product**: Remove products with confirmation
- **Search**: Real-time search functionality
- **Responsive Design**: Mobile-friendly UI with Tailwind CSS

### Backend (Node.js/Express)
- **RESTful API**: Complete CRUD operations for products
- **CORS Enabled**: Cross-origin requests support
- **In-Memory Storage**: Fast development with persistent data during runtime
- **Error Handling**: Proper HTTP status codes and error messages

### API Endpoints
- `GET /products` - Get all products
- `GET /products/:id` - Get single product by ID
- `POST /products` - Create new product
- `PUT /products/:id` - Update existing product
- `DELETE /products/:id` - Delete product

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern React with hooks
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
Assignment-no-11/
├── Backend (Assignment-no-10)/
│   ├── app.js
│   ├── package.json
│   └── src/
│       ├── controller/
│       │   └── productController.js
│       └── routes/
│           └── productRoutes.js
├── Frontend (Assignment-no-9)/
│   ├── package.json
│   ├── index.html
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── context/
│       │   └── ProductContext.jsx
│       ├── components/
│       │   ├── Navbar.jsx
│       │   └── ProductCard.jsx
│       └── pages/
│           ├── Home.jsx
│           ├── AddProduct.jsx
│           ├── EditProduct.jsx
│           └── ProductDetails.jsx
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   cd YOUR_REPO_NAME
   ```

2. **Backend Setup**
   ```bash
   cd "Backend (Assignment-no-10)"
   npm install
   npm start
   ```
   Backend will run on http://localhost:3000

3. **Frontend Setup** (in a new terminal)
   ```bash
   cd "Frontend (Assignment-no-9)"
   npm install
   npm run dev
   ```
   Frontend will run on http://localhost:5173

4. **Access the Application**
   - Open http://localhost:5173 in your browser
   - Start managing products!

## 📝 Usage

1. **View Products**: Browse all products on the home page
2. **Add Product**: Click "Add Product" to create new items
3. **Edit Product**: Click "Edit" on any product card
4. **Delete Product**: Click "Delete" with confirmation
5. **Search**: Use the search bar to filter products

## 🔧 Development

### Available Scripts

**Backend:**
- `npm start` - Start the Express server

**Frontend:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📚 Learning Outcomes

This project demonstrates:
- Full-stack development with MERN stack components
- RESTful API design and implementation
- Frontend-backend integration
- State management with React Context
- CRUD operations
- Responsive web design
- Git version control

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is part of an educational assignment and is not licensed for commercial use.

## 🙏 Acknowledgments

- Assignment requirements from course curriculum
- React and Express.js documentation
- Tailwind CSS for styling
- Open source community