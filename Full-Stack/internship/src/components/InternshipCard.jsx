export default function InternshipCard({ title, category }) {
  return (
    <div className="bg-white shadow rounded-lg p-6 flex flex-col">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="mb-4">{category}</p>
      <button className="mt-auto bg-green-500 text-white px-4 py-2 rounded">Apply</button>
    </div>
  );
}