import DashboardHeader from "../components/layout/DashboardHeader";
import OwnerCard from "../components/cards/OwnerCard";
import BottomNavOwner from "../components/BottomNavOwner";

export default function OwnerHome() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white pb-24">

      <DashboardHeader />

      <div className="max-w-md mx-auto px-4 py-6 space-y-5">

        <OwnerCard />

      </div>

      <BottomNavOwner />

    </div>
  );
}