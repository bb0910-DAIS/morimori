export default function ModeSwitch({ mode, setMode }) {
  return (
    <div className="bg-white rounded-2xl shadow p-4">

      <p className="text-sm text-gray-500 mb-3">
        表示モード
      </p>

      <div className="flex rounded-xl overflow-hidden border">

        <button
          onClick={() => setMode("mokuiku")}
          className={`flex-1 py-3 font-bold transition ${
            mode === "mokuiku"
              ? "bg-green-600 text-white"
              : "bg-white text-gray-600"
          }`}
        >
          🌱 MOKUIKU
        </button>

        <button
          onClick={() => setMode("owner")}
          className={`flex-1 py-3 font-bold transition ${
            mode === "owner"
              ? "bg-blue-700 text-white"
              : "bg-white text-gray-600"
          }`}
        >
          🏢 OWNER
        </button>

      </div>

    </div>
  );
}