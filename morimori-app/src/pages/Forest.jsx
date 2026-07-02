import DashboardHeader from "../components/layout/DashboardHeader";
import ForestCard from "../components/cards/ForestCard";
import WeatherCard from "../components/cards/WeatherCard";
import BottomNav from "../components/BottomNav";

export default function Forest({ mode, setMode }) {

    return(

        <div className="min-h-screen bg-green-50 pb-24">

            <DashboardHeader

mode={mode}

setMode={setMode}

/>

            <div className="max-w-md mx-auto px-4 py-5 space-y-5">

                <ForestCard/>

                <WeatherCard/>

            </div>

            <BottomNav/>

        </div>

    )

}