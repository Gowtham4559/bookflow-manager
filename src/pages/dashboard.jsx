export default function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Dashboard</h1>

      <div className="grid grid-cols-4 gap-4">
        <div className="p-5 bg-white shadow rounded">Books: --</div>
        <div className="p-5 bg-white shadow rounded">Authors: --</div>
        <div className="p-5 bg-white shadow rounded">Publications: --</div>
        <div className="p-5 bg-white shadow rounded">Copies: --</div>
      </div>

      <div className="mt-6 p-5 bg-white shadow rounded">
        Table data here (Orders for admin / biller)
      </div>
    </div>
  );
}
