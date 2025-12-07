import { NavLink } from "react-router-dom";

const menu = [
  { name: "Dashboard", path: "/" },
  { name: "Authors", path: "/authors" },
  { name: "Publications", path: "/publications" },
  { name: "Books", path: "/books" },
  { name: "Orders", path: "/orders" },
];

export default function Sidebar() {
  return (
    <div className="w-64 bg-white shadow-md h-full p-5">

      <h1 className="text-xl font-bold mb-6">BookShelf ERP</h1>

      <ul className="space-y-3">
        {menu.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `block p-2 rounded transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-700 hover:bg-gray-200"
                }`
              }
            >
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>

    </div>
  );
}
