import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./components/mainLayout";

// Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Authors from "./components/authors";
import Publications from "./components/publications";
import Books from "./components/books";
import Orders from "./components/orders";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Private */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/authors" element={<Authors />} />
          <Route path="/publications" element={<Publications />} />
          <Route path="/books" element={<Books />} />
          <Route path="/orders" element={<Orders />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}
