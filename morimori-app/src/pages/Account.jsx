import DashboardHeader from "../components/layout/DashboardHeader";
import BottomNavOwner from "../components/BottomNavOwner";

export default function Account() {
  return (
    <div className="min-h-screen bg-green-50 pb-24">

      <DashboardHeader />

      <div className="max-w-md mx-auto px-4 py-5">

        <div className="bg-white rounded-3xl shadow-xl p-6">

          <div className="text-center">

            <div className="text-6xl">
              🏢
            </div>

            <h2 className="text-2xl font-bold mt-3">
              GLACIAS株式会社
            </h2>

            <p className="text-gray-500">
              森林オーナー
            </p>

          </div>

          <div className="grid grid-cols-2 gap-4 mt-8">

            <div className="bg-green-50 rounded-2xl p-4">

              <p className="text-gray-500">
                管理森林
              </p>

              <h3 className="text-2xl font-bold text-green-700">
                12ha
              </h3>

            </div>

            <div className="bg-green-50 rounded-2xl p-4">

              <p className="text-gray-500">
                会員種別
              </p>

              <h3 className="text-xl font-bold text-green-700">
                PREMIUM
              </h3>

            </div>

          </div>

          <div className="mt-8 bg-green-50 rounded-2xl p-4">

            <h3 className="font-bold">
              🌲 契約状況
            </h3>

            <p className="mt-2">
              木頭地区森林オーナー契約中
            </p>

          </div>

        </div>

      </div>

      <BottomNavOwner />

    </div>
  );
}