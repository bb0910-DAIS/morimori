import { motion } from "framer-motion";
import forestData from "../../data/forestData";

export default function OwnerCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-3xl shadow-xl overflow-hidden"
    >
      {/* ヘッダー */}
      <div className="bg-gradient-to-r from-green-700 to-emerald-600 text-white p-6">
        <p className="text-sm opacity-90">🌲 OWNER MODE</p>

        <h2 className="text-3xl font-bold mt-2">
          森林ダッシュボード
        </h2>

        <p className="mt-3 text-green-100">
          {forestData.name}
        </p>

        <p className="text-sm text-green-200 mt-1">
          最終更新：{forestData.lastUpdate}
        </p>
      </div>

      {/* 基本情報 */}
      <div className="grid grid-cols-2 gap-4 p-5">

        <div className="bg-green-50 rounded-2xl p-4 shadow-sm">
          <p className="text-sm text-gray-500">
            🌳 森林健康度
          </p>

          <h2 className="text-3xl font-bold text-green-700 mt-2">
            {forestData.health}%
          </h2>
        </div>

        <div className="bg-green-50 rounded-2xl p-4 shadow-sm">
          <p className="text-sm text-gray-500">
            🌱 CO₂吸収量
          </p>

          <h2 className="text-3xl font-bold text-green-700 mt-2">
            {forestData.co2}
          </h2>
        </div>

        <div className="bg-blue-50 rounded-2xl p-4 shadow-sm">
          <p className="text-sm text-gray-500">
            🌲 所有面積
          </p>

          <h2 className="text-3xl font-bold text-blue-700 mt-2">
            {forestData.area}
          </h2>
        </div>

        <div className="bg-yellow-50 rounded-2xl p-4 shadow-sm">
          <p className="text-sm text-gray-500">
            💴 推定森林価値
          </p>

          <h2 className="text-2xl font-bold text-yellow-700 mt-2">
            {forestData.value}
          </h2>
        </div>

      </div>

      {/* AI診断 */}
      <div className="px-5 pb-5">

        <div className="bg-emerald-50 rounded-2xl p-5">

          <h3 className="text-lg font-bold text-emerald-900 mb-4">
            🤖 AI森林診断
          </h3>

          <div className="space-y-3">

            {forestData.diagnosis.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3"
              >
                <div className="mt-1 text-green-600">
                  ✅
                </div>

                <p className="text-gray-700 leading-relaxed">
                  {item}
                </p>
              </div>
            ))}

          </div>

        </div>

      </div>

      {/* AIレポート */}
      <div className="px-5 pb-5">

        <div className="bg-blue-50 rounded-2xl p-5">

          <h3 className="text-lg font-bold text-blue-900">
            📄 AIレポート
          </h3>

          <p className="mt-4 leading-8 text-gray-700">
            {forestData.report}
          </p>

        </div>

      </div>

      {/* 最近の活動 */}
      <div className="px-5 pb-6">

        <div className="bg-gray-50 rounded-2xl p-5">

          <h3 className="text-lg font-bold text-gray-800 mb-4">
            🕒 最近の活動
          </h3>

          <div className="space-y-3">

            {forestData.activities.map((activity, index) => (
              <div
                key={index}
                className="flex justify-between items-center border-b border-gray-200 pb-2"
              >
                <span className="text-gray-700">
                  {activity}
                </span>

                <span className="text-green-600 text-sm">
                  完了
                </span>

              </div>
            ))}

          </div>

        </div>

      </div>
    </motion.div>
  );
}