import userData from "../../data/userData";
import treeData from "../../data/treeData";
import { Link } from "react-router-dom";

export default function DashboardHeader() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-green-50/90 border-b border-green-100">

      <div className="max-w-md mx-auto px-5 py-4">

        <div className="flex justify-between items-start">

          <div>

            <h1 className="text-2xl font-bold text-green-900">
              🌳 MORIMORI MOKUIKU
            </h1>

            <p className="text-xs text-gray-500">
              森を育て、未来へつなぐ。
            </p>

          </div>

          <Link
            to="/"
            className="bg-white hover:bg-green-100 border border-green-200 text-green-700 rounded-xl px-3 py-2 shadow transition text-sm font-semibold"
          >
            🏠 ホーム
          </Link>

        </div>

        <div className="grid grid-cols-3 gap-3 mt-5">

          <div className="bg-white rounded-2xl p-3 shadow">

            <p className="text-xs text-gray-500">
              会員
            </p>

            <p className="font-bold text-green-700">
              👑 {userData.membership}
            </p>

          </div>

          <div className="bg-white rounded-2xl p-3 shadow">

            <p className="text-xs text-gray-500">
              森の実
            </p>

            <p className="font-bold text-green-700">
              🌰 {userData.point}
            </p>

          </div>

          <div className="bg-white rounded-2xl p-3 shadow">

            <p className="text-xs text-gray-500">
              健康度
            </p>

            <p className="font-bold text-green-700">
              🌳 {treeData.health}%
            </p>

          </div>

        </div>

      </div>

    </header>
  );
}