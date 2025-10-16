# ProShop - MERN E-commerce Platform

Welcome to ProShop, a full-featured e-commerce website built using the MERN stack (MongoDB, Express.js, React, Node.js). This project was created as an MVP to demonstrate a modern, scalable, and interactive online store.

## Features

- **Full-featured shopping cart:** Add, remove, and update products in the cart.
- **Product reviews and ratings:** (To be implemented in a future version)
- **Top products carousel:** (To be implemented in a future version)
- **Product pagination:** (To be implemented in a future version)
- **User authentication & authorization:** (To be implemented in a future version)
- **Admin product management:** Admins can create, edit, and delete products.
- **Admin user management:** (To be implemented in a future version)
- **Admin order details page:** (To be implemented in a future version)
- **PayPal / credit card integration:** (To be implemented in a future version)

## Getting Started

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/en/)
- [MongoDB](https://www.mongodb.com/try/download/community) (or use the built-in in-memory server for development)

### Installation

1.  **Clone the repository**
    ```bash
    git clone <repository-url>
    cd <repository-name>
    ```

2.  **Install backend dependencies**
    ```bash
    cd backend
    npm install
    ```

3.  **Install frontend dependencies**
    ```bash
    cd ../frontend
    npm install
    ```

### Running the Application

This project includes a backend server and a frontend client, which must be run simultaneously.

1.  **Run the backend server**
    - The backend uses an in-memory MongoDB server, so no separate database setup is required for development.
    - From the `backend` directory:
      ```bash
      npm start
      ```
    - The server will start on `http://localhost:5000`.

2.  **Run the frontend client**
    - The frontend is a React application created with Vite.
    - From the `frontend` directory:
      ```bash
      npm run dev
      ```
    - The application will open in your browser at `http://localhost:5173` (or another port if 5173 is busy).

The frontend development server is configured to proxy API requests to the backend server, so you can start developing right away.

## Built With

-   [React](https://reactjs.org/) - Frontend library
-   [Redux Toolkit](https://redux-toolkit.js.org/) - State management
-   [React Bootstrap](https://react-bootstrap.github.io/) - UI framework
-   [Node.js](https://nodejs.org/) - Backend runtime
-   [Express.js](https://expressjs.com/) - Backend framework
-   [MongoDB](https://www.mongodb.com/) - Database
-   [Mongoose](https://mongoosejs.com/) - MongoDB object modeling
-   [Vite](https://vitejs.dev/) - Frontend tooling
-   [mongodb-memory-server](https://github.com/nodkz/mongodb-memory-server) - In-memory MongoDB for development