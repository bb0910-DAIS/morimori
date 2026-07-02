import userData from "../../data/userData";

export default function MembershipCard() {
  const isPremium = userData.membership === "premium";
  const isCorporate = userData.membership === "corporate";

  return (
    <div className="bg-white rounded-3xl shadow-xl p-5">

      <h2 className="text-xl font-bold text-green-900">
        👑 会員ステータス
      </h2>

      <div className="mt-5">

        {isPremium && (

          <div className="bg-yellow-50 rounded-2xl p-4">

            <p className="text-lg font-bold text-yellow-700">

              🌳 切り株主

            </p>

            <ul className="mt-3 space-y-2 text-sm">

              <li>✅ 森林健康診断</li>

              <li>✅ ドローン解析</li>

              <li>✅ 毎月木製ギフト</li>

            </ul>

          </div>

        )}

        {isCorporate && (

          <div className="bg-blue-50 rounded-2xl p-4">

            <p className="text-lg font-bold text-blue-700">

              🏢 ESGパートナー

            </p>

            <ul className="mt-3 space-y-2 text-sm">

              <li>✅ ESGダッシュボード</li>

              <li>✅ CO₂レポート</li>

              <li>✅ 森林管理エリア</li>

            </ul>

          </div>

        )}

        {!isPremium && !isCorporate && (

          <div className="bg-gray-100 rounded-2xl p-4">

            <p className="font-bold">

              🌱 無料会員

            </p>

            <p className="mt-2 text-sm">

              切り株主になると

              森林健康診断や

              木製ギフトが利用できます。

            </p>

          </div>

        )}

      </div>

    </div>
  );
}