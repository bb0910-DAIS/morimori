import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useMemo } from "react";

export default function Welcome() {
  const leaves = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 6,
        duration: 12 + Math.random() * 6,
        size: 20 + Math.random() * 18,
        rotate: Math.random() * 360,
        icon: ["🍃", "🌿", "🍂"][Math.floor(Math.random() * 3)],
      })),
    []
  );

  return (
    <div className="relative overflow-hidden min-h-screen bg-gradient-to-b from-green-50 via-white to-green-100 flex flex-col items-center justify-center px-6">

      {/* 落ち葉アニメーション */}
      {leaves.map((leaf) => (
        <motion.div
          key={leaf.id}
          className="absolute pointer-events-none select-none"
          style={{
            left: `${leaf.left}%`,
            fontSize: `${leaf.size}px`,
            zIndex: 0,
          }}
          initial={{
            y: -120,
            rotate: leaf.rotate,
            opacity: 0,
          }}
          animate={{
            y: "110vh",
            x: [0, 25, -20, 15],
            rotate: leaf.rotate + 360,
            opacity: [0, 0.7, 0.7, 0],
          }}
          transition={{
            duration: leaf.duration,
            repeat: Infinity,
            ease: "linear",
            delay: leaf.delay,
          }}
        >
          {leaf.icon}
        </motion.div>
      ))}

      {/* ロゴ */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center"
      >
        <div className="text-8xl">
          🌳
        </div>

        <h1 className="mt-6 text-4xl font-black text-green-900">
          MORIMORI
        </h1>

        <h2 className="text-2xl font-bold text-green-700">
          MOKUIKU
        </h2>

        <p className="mt-4 text-gray-500">
          森を育て、未来へつなぐ。
        </p>
      </motion.div>

      {/* ボタン */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="relative z-10 w-full max-w-sm mt-14 space-y-5"
      >
        <Link to="/mokuiku">
          <button className="w-full bg-green-600 hover:bg-green-700 text-white rounded-3xl py-5 shadow-xl transition-all hover:scale-105">
            <div className="text-2xl">
              👦 木育モード
            </div>

            <div className="text-sm opacity-90 mt-2">
              木を育てて森を学ぼう
            </div>
          </button>
        </Link>

        <Link to="/owner">
          <button className="w-full bg-blue-700 hover:bg-blue-800 text-white rounded-3xl py-5 shadow-xl transition-all hover:scale-105">
            <div className="text-2xl">
              🏢 オーナーモード
            </div>

            <div className="text-sm opacity-90 mt-2">
              那賀町の森林を見える化
            </div>
          </button>
        </Link>
      </motion.div>

      <p className="relative z-10 mt-12 text-gray-400 text-sm">
  Naka Town DAIS Project
</p>
    </div>
  );
}