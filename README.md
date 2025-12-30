# 🎅 Santa's Magic Workshop

Welcome to **Santa's Magic Workshop**, the official North Pole digital portal! This interactive web application connects children directly with Santa's workshop, allowing them to send wishes and experience the magic of Christmas through a modern, responsive interface.

## 🌟 Features

-   **Interactive Home Page**: Festive hero section with smooth animations and holiday-themed call-to-actions.
-   **User Passwords & Authentication**: Secure signup and login system to keep every child's wish list private.
-   **Wish Submission**: A dedicated "Write to Santa" form where users can describe their holiday dreams.
-   **Magical Dashboard**: Personalized dashboard for users to track the status of their wishes.
-   **Gift Reveal System**: Interactive "Gift Reveal" feature where users can see what Santa has picked for them.
-   **Admin Portal**: A professional dashboard for Santa (Admin) to manage users and coordinate wish fulfillment.
-   **Snowfall Animation**: Persistent, beautiful snowfall effect across the entire application.
-   **Professional Error Handling**: Custom error boundaries and graceful fallbacks for a smooth experience.

## 🛠️ Tech Stack

### Frontend
-   **React**: Core library for the user interface.
-   **Vite**: Next-generation frontend tooling for fast builds.
-   **Tailwind CSS**: Utility-first CSS framework for premium styling and responsiveness.
-   **Framer Motion**: Powerful animation library for festive transitions.
-   **Lucide React**: Beautifully simple, consistent iconography.
-   **Axios**: For seamless API communication.

### Backend
-   **Node.js & Express**: Scalable backend architecture.
-   **MongoDB**: Robust NoSQL database for storing magical wishes.
-   **Mongoose**: Elegant object modeling for Node.js.
-   **JWT (JSON Web Tokens)**: Secure authentication and session management.
-   **Bcrypt.js**: High-security password hashing.

## 🚀 Setup Instructions

### Prerequisites
-   Node.js (v18 or higher)
-   MongoDB Atlas account or local MongoDB instance

### 1. Clone & Install
```bash
# Install frontend dependencies
cd client
npm install

# Install backend dependencies
cd ../server
npm install
```

### 2. Environment Configuration
Create a `.env` file in the `server` directory with the following variables:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
NODE_ENV=development
```

### 3. Running the Application
Open two terminal windows/tabs:

**Terminal 1 (Backend):**
```bash
cd server
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd client
npm run dev
```

The application will be accessible at `http://localhost:5173`.

## 📸 Screenshots

### Home Page
![Home Page](/hero.png)

### Santa's Workshop
![Workshop](/gifts.png)

---

*Made with ✨ and 🎄 at the North Pole.*
