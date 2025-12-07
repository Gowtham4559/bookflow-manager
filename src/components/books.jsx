export default function Books() {
  return (
    <div>
      <div className="flex justify-between">
        <h1 className="text-2xl font-semibold">Books</h1>
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Add Book</button>
      </div>

      <div className="bg-white p-5 shadow mt-4 rounded">
        List Books Table Here
      </div>
    </div>
  );
}
