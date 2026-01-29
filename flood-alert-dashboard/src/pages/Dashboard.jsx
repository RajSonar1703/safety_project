import Sidebar from "../components/Sidebar";
import AlertCard from "../components/AlertCard";
import MapView from "../components/MapView";
import Insights from "../components/Insights";

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-slate-100">
      <Sidebar />

      <div className="flex-1 p-6 overflow-y-auto">
        <h1 className="text-2xl font-semibold mb-5">Dashboard</h1>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <AlertCard
            title="Rainfall Alert"
            value="48.3 mm"
            status="Warning"
          />
          <AlertCard
            title="Water Level Alert"
            value="23.7 m"
            status="Danger"
          />
          <AlertCard
            title="General Alert"
            value="No Warning"
            status="Normal"
          />
        </div>

        <div className="grid grid-cols-3 gap-6">
          <MapView />
          <Insights />
        </div>
      </div>
    </div>
  );
}
