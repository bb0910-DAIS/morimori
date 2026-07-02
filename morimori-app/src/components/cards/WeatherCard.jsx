export default function WeatherCard() {

  return (

<div className="bg-white rounded-3xl shadow-xl p-5">

<h2 className="text-xl font-bold text-green-900">

🍃 今日の森

</h2>

<div className="grid grid-cols-3 gap-4 mt-5">

<div className="bg-green-50 rounded-2xl p-4 text-center">

<div className="text-3xl">

☀️

</div>

<p className="mt-2 text-sm">

天気

</p>

<p className="font-bold">

晴れ

</p>

</div>

<div className="bg-green-50 rounded-2xl p-4 text-center">

<div className="text-3xl">

🌡️

</div>

<p className="mt-2 text-sm">

気温

</p>

<p className="font-bold">

23℃

</p>

</div>

<div className="bg-green-50 rounded-2xl p-4 text-center">

<div className="text-3xl">

💧

</div>

<p className="mt-2 text-sm">

湿度

</p>

<p className="font-bold">

72%

</p>

</div>

</div>

</div>

  );

}