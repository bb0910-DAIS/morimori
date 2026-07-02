import { motion } from "framer-motion";
import forest from "../../assets/forest.jpg";
import forestData from "../../data/forestData";

export default function ForestCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-white rounded-3xl shadow-xl overflow-hidden"
    >
      <div className="relative">

        <img
          src={forest}
          alt="森林"
          className="w-full h-64 object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        <div className="absolute top-4 left-4">

          <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm">

            🛰 AI解析中

          </span>

        </div>

        <div className="absolute bottom-5 left-5 text-white">

          <p className="text-sm opacity-80">

            ドローンライブビュー

          </p>

          <h2 className="text-3xl font-bold">

            {forestData.name}

          </h2>

        </div>

      </div>

      <div className="p-5">

        <div className="grid grid-cols-2 gap-4">

          <div className="bg-green-50 rounded-2xl p-4">

            <p className="text-sm text-gray-500">

              森林健康度

            </p>

            <p className="text-3xl font-bold text-green-700">

              {forestData.health}%

            </p>

          </div>

          <div className="bg-green-50 rounded-2xl p-4">

            <p className="text-sm text-gray-500">

              CO₂吸収量

            </p>

            <p className="text-3xl font-bold text-green-700">

              {forestData.co2}

            </p>

          </div>

        </div>

        <div className="mt-5 bg-green-100 rounded-2xl p-4">

          <h3 className="font-bold text-green-900">

            🌳 AI森林レポート

          </h3>

          <p className="mt-2 text-sm leading-7 text-gray-700">

            {forestData.report}

          </p>

        </div>

      </div>

    </motion.div>
  );
}