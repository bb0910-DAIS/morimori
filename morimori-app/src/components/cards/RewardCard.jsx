import { useState } from "react";
import { motion } from "framer-motion";

export default function RewardCard() {

  const [point, setPoint] = useState(1240);

  const [received, setReceived] = useState(false);

  function receivePoint() {

    if (received) return;

    setPoint(point + 20);

    setReceived(true);

  }

  return (

    <div className="bg-white rounded-3xl shadow-xl p-5">

      <h2 className="text-xl font-bold text-green-900">

🌰 今日の森の実

      </h2>

      <p className="text-gray-500 mt-2">

毎日1回受け取れます

      </p>

      <motion.p

        key={point}

        initial={{ scale: 0.5 }}

        animate={{ scale: 1 }}

        className="text-5xl font-bold text-green-700 mt-5"

      >

{point}

      </motion.p>

      <button

        onClick={receivePoint}

        disabled={received}

        className={`

mt-6

w-full

rounded-2xl

py-3

font-bold

text-white

transition

${received

? "bg-gray-400"

: "bg-green-600 hover:bg-green-700"}

`}

      >

        {received ? "受け取り済み🌱" : "🌰 受け取る"}

      </button>

    </div>

  );

}