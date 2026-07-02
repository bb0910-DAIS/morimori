import { motion } from "framer-motion";
import giftData from "../../data/giftData";

export default function GiftCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-white rounded-3xl shadow-xl overflow-hidden"
    >
      {/* ヘッダー */}

      <div className="bg-gradient-to-r from-green-600 to-emerald-500 text-white p-6">

        <h2 className="text-2xl font-bold">
          🎁 MORIMORI GIFT
        </h2>

        <p className="opacity-90 mt-1">
          森を育てて、木のぬくもりを受け取ろう。
        </p>

      </div>

      {/* ポイント */}

      <div className="p-6">

        <div className="bg-green-50 rounded-2xl p-5">

          <p className="text-gray-500">
            保有している森の実
          </p>

          <h2 className="text-5xl font-bold text-green-700 mt-2">
            🌰 {giftData.points}
          </h2>

        </div>

        {/* 今月のおすすめ */}

        <h3 className="mt-8 text-xl font-bold text-green-900">
          🌟 今月のおすすめ
        </h3>

        <div className="mt-4 bg-white border rounded-2xl p-5 shadow">

          <div className="text-7xl text-center">

            🪵

          </div>

          <h4 className="text-xl font-bold mt-4">

            {giftData.recommend.name}

          </h4>

          <p className="text-gray-500 mt-2">

            {giftData.recommend.description}

          </p>

          <div className="flex justify-between items-center mt-6">

            <span className="font-bold text-green-700 text-xl">

              🌰 {giftData.recommend.point}

            </span>

            <button className="bg-green-600 hover:bg-green-700 text-white rounded-xl px-5 py-3">

              交換する

            </button>

          </div>

        </div>

        {/* プレミアム */}

        <div className="mt-8 bg-yellow-50 border-2 border-yellow-300 rounded-2xl p-5">

          <div className="flex justify-between">

            <h3 className="font-bold text-yellow-800">

              👑 プレミアム限定

            </h3>

            <span>

              PREMIUM

            </span>

          </div>

          <div className="text-6xl text-center mt-4">

            🎁

          </div>

          <h4 className="text-xl font-bold mt-4">

            {giftData.premium.name}

          </h4>

          <p className="mt-2 text-gray-600">

            {giftData.premium.description}

          </p>

          <button className="mt-6 w-full bg-yellow-500 text-white py-3 rounded-xl">

            プレミアム限定ギフト

          </button>

        </div>

      </div>

    </motion.div>
  );
}