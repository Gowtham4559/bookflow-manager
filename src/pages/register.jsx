import { Link } from "react-router-dom";

export default function Register() {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">

      <div className="w-96 bg-white shadow p-6 rounded">
        <h1 className="text-xl font-semibold mb-5 text-center">Register</h1>

        <input className="w-full p-2 mb-3 border rounded" placeholder="Name" />
        <input className="w-full p-2 mb-3 border rounded" placeholder="Email" />
        <input className="w-full p-2 mb-3 border rounded" placeholder="Username" />
        <input className="w-full p-2 mb-3 border rounded" placeholder="Password" type="password" />

        <button className="w-full bg-blue-600 text-white py-2 rounded">Register</button>

        <p className="text-center mt-3 text-sm">
          Have an account? <Link to="/login" className="text-blue-600">Login</Link>
        </p>
      </div>

    </div>
  );
}
