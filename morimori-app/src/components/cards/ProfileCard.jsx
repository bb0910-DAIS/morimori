import { motion } from "framer-motion";
import userData from "../../data/userData";
import treeData from "../../data/treeData";

export default function ProfileCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="bg-white rounded-3xl shadow-xl p-6"
    >

      <div className="text-center">

        <div className="text-7xl">
          👤
        </div>

        <h2 className="text-2xl font-bold mt-3">

          {userData.name}

        </h2>

        <p className="text-gray-500">

          MORIMORI MEMBER

        </p>

      </div>

      <div className="grid grid-cols-2 gap-4 mt-8">

        <div className="bg-green-50 rounded-2xl p-4">

          <p className="text-sm text-gray-500">

            会員資格

          </p>

          <h3 className="text-xl font-bold text-green-700">

            👑 切り株主

          </h3>

        </div>

        <div className="bg-green-50 rounded-2xl p-4">

          <p className="text-sm text-gray-500">

            あなたの森

          </p>

          <h3 className="text-xl font-bold text-green-700">

            Lv.{treeData.level}

          </h3>

        </div>

      </div>

      <div className="mt-8">

        <h3 className="font-bold text-green-900">

          🏅 獲得バッジ

        </h3>

        <div className="flex flex-wrap gap-3 mt-4">

          {userData.badges.map((badge)=>(

            <div
              key={badge}
              className="bg-green-100 rounded-full px-4 py-2"
            >

              {badge}

            </div>

          ))}

        </div>

      </div>

    </motion.div>
  );
}