import DashboardHeader from "../components/layout/DashboardHeader";
import BottomNavOwner from "../components/BottomNavOwner";

export default function Report() {
  return (
    <div className="min-h-screen bg-green-50 pb-24">

      <DashboardHeader />

      <div className="max-w-md mx-auto px-4 py-5">

        <div className="bg-white rounded-3xl shadow-xl p-6">

          <h2 className="text-2xl font-bold text-green-900">
            📈 AI森林レポート
          </h2>

          <div className="mt-6 space-y-4">

            <div className="bg-green-50 rounded-2xl p-4">

              <h3 className="font-bold">
                🌳 森林健康度
              </h3>

              <p className="mt-2">
                前月より2%改善しました。
              </p>

            </div>

            <div className="bg-green-50 rounded-2xl p-4">

              <h3 className="font-bold">
                🌍 CO₂吸収量
              </h3>

              <p className="mt-2">
                年間1.42tを吸収しています。
              </p>

            </div>

            <div className="bg-green-50 rounded-2xl p-4">

              <h3 className="font-bold">
                🦌 食害リスク
              </h3>

              <p className="mt-2">
                シカの活動が増加しています。
              </p>

            </div>

          </div>

        </div>

      </div>

      <BottomNavOwner />

    </div>
  );
}