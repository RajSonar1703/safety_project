export default function AlertCard({ title, value, status }) {
  const color =
    status === "Danger"
      ? "text-red-600"
      : status === "Warning"
      ? "text-orange-500"
      : "text-green-600";

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-lg mt-1">{value}</p>
      <span className={`text-sm font-medium ${color}`}>{status}</span>
    </div>
  );
}
