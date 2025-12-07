export default function Topbar() {
  return (
    <div className="w-full p-4 bg-white shadow-sm flex justify-between items-center">
      <h2 className="text-lg font-semibold">Dashboard</h2>

      <div className="flex items-center gap-4">
        <span className="text-gray-600">Admin</span>
        <button className="bg-red-500 text-white px-3 py-1 rounded text-sm">
          Logout
        </button>
      </div>
    </div>
  );
}
