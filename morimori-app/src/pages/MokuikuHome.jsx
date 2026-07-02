import DashboardHeader from "../components/layout/DashboardHeader";
import TreeCard from "../components/cards/TreeCard";
import NewsCard from "../components/cards/NewsCard";
import BottomNav from "../components/BottomNav";

export default function MokuikuHome() {
  return (
    <div className="min-h-screen bg-green-50 pb-24">

      <DashboardHeader />

      <div className="max-w-md mx-auto px-4 py-5 space-y-5">

        <TreeCard />

        <NewsCard />

      </div>

      <BottomNav />

    </div>
  );
}