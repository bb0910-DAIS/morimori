import DashboardHeader from "../components/layout/DashboardHeader";
import GiftCard from "../components/cards/GiftCard";
import BottomNav from "../components/BottomNav";

export default function Gift({ mode, setMode }) {
  return (
    <div className="min-h-screen bg-green-50 pb-24">

      <DashboardHeader

mode={mode}

setMode={setMode}

/>

      <div className="max-w-md mx-auto px-4 py-5">

        <GiftCard />

      </div>

      <BottomNav />

    </div>
  );
}