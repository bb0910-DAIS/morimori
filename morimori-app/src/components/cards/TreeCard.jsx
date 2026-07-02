import { motion } from "framer-motion";
import { useState } from "react";

import treeData from "../../data/treeData";
import creatureData from "../../data/creatureData";

export default function TreeCard() {
  const [exp, setExp] = useState(treeData.exp);
  const [fruit, setFruit] = useState(treeData.fruits);
  const [received, setReceived] = useState(false);

  const progress = (exp / treeData.nextLevel) * 100;

  const treeEmoji =
    treeData.level < 5
      ? "🌱"
      : treeData.level < 10
      ? "🌿"
      : treeData.level < 20
      ? "🌳"
      : treeData.level < 40
      ? "🌲"
      : "🌳✨";

  const creatures = creatureData.filter(
    (creature) => creature.level <= treeData.level
  );

  function receiveFruit() {
    if (received) return;

    setFruit(fruit + 1);
    setExp(exp + 20);
    setReceived(true);
  }

  return (
    <div className="bg-white rounded-3xl shadow-xl p-6">

      {/* タイトル */}

      <div className="flex justify-between items-center">

        <div>

          <h2 className="text-2xl font-bold text-green-900">
            🌳 あなたの森
          </h2>

          <p className="text-gray-500">
            {treeData.stage}
          </p>

        </div>

        <div className="text-right">

          <p className="text-xs text-gray-500">
            Lv.
          </p>

          <p className="text-3xl font-bold text-green-700">
            {treeData.level}
          </p>

        </div>

      </div>

      {/* 木 */}

      <motion.div
        className="text-center mt-8"
        animate={{
          rotate: [-1, 1, -1],
        }}
        transition={{
          repeat: Infinity,
          duration: 4,
        }}
      >

        <div className="text-8xl">

          {treeEmoji}

        </div>

        <p className="mt-2 text-green-700 font-semibold">

          {treeData.name}

        </p>

      </motion.div>

      {/* 生きもの */}

      <div className="mt-6 text-center">

        <p className="text-gray-500 text-sm">

森の仲間

        </p>

        <div className="text-4xl mt-2">

          {creatures.map((item) => (

            <span
              key={item.name}
              className="mx-2"
            >
              {item.emoji}
            </span>

          ))}

        </div>

      </div>

      {/* EXP */}

      <div className="mt-8">

        <div className="flex justify-between text-sm">

          <span>成長ゲージ</span>

          <span>

            {exp} / {treeData.nextLevel}

          </span>

        </div>

        <div className="mt-2 h-4 rounded-full bg-gray-200 overflow-hidden">

          <motion.div
            initial={{ width: 0 }}
            animate={{
              width: `${progress}%`,
            }}
            className="h-full bg-gradient-to-r from-lime-400 to-green-600"
          />

        </div>

      </div>

      {/* 森の実 */}

      <div className="mt-8 bg-green-50 rounded-2xl p-5">

        <div className="flex justify-between items-center">

          <div>

            <p className="font-bold text-green-800">

🌰 今日の森の実

            </p>

            <p className="text-sm text-gray-500">

保有：{fruit}個

            </p>

          </div>

          <button
            onClick={receiveFruit}
            disabled={received}
            className={`rounded-xl px-5 py-3 text-white font-bold transition

${
  received
    ? "bg-gray-400"
    : "bg-green-600 hover:bg-green-700"
}`}
          >

            {received ? "収穫済み" : "収穫する"}

          </button>

        </div>

      </div>

      {/* コメント */}

      <div className="mt-6 bg-amber-50 rounded-2xl p-4">

        <p className="text-sm text-gray-600">

💬 今日のひとこと

        </p>

        <p className="mt-2 font-semibold">

「今日も元気に育っています🌳」

        </p>

      </div>

    </div>
  );
}