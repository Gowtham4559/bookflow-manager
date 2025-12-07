import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">

      <div className="w-96 bg-white shadow p-6 rounded">
        <h1 className="text-xl font-semibold mb-5 text-center">Login</h1>

        <input className="w-full p-2 mb-3 border rounded" placeholder="Email" />
        <input className="w-full p-2 mb-3 border rounded" placeholder="Password" type="password" />

        <button className="w-full bg-blue-600 text-white py-2 rounded">Login</button>

        <p className="text-center mt-3 text-sm">
          No account? <Link to="/register" className="text-blue-600">Register</Link>
        </p>
      </div>

    </div>
  );
}
