export default function Sidebar() {
  return (
    <div className="w-64 bg-blue-700 text-white p-5">
      <h2 className="text-xl font-bold mb-6">Flood Alert System</h2>

      <ul className="space-y-4">
        <li className="cursor-pointer">Dashboard</li>
        <li className="cursor-pointer">Data Drill Down</li>
        <li className="cursor-pointer">Alert Management</li>
        <li className="cursor-pointer">Incident Management</li>
      </ul>
    </div>
  );
}
