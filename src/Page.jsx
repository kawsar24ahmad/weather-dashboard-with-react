import { useContext, useEffect, useState } from "react";
import Header from "./components/header/Header";
import WeatherBoard from "./components/weather/WeatherBoard";
import { WeatherContext } from "./context";

import ClearSkyImg from './assets/backgrounds/clear-sky.jpg';
import FewCloudsImg from './assets/backgrounds/few-clouds.jpg';
import MistImg from './assets/backgrounds/mist.jpeg';
import RainyDayImg from './assets/backgrounds/rainy-day.jpg';
import ScatteredCloudsImg from './assets/backgrounds/scattered-clouds.jpg';
import ShowerRainImg from './assets/backgrounds/shower-rain.jpg';
import SnowImg from './assets/backgrounds/snow.jpg';
import SunnyImg from './assets/backgrounds/sunny.jpg';
import ThunderStormImg from './assets/backgrounds/thunderstorm.jpg';
import WinterImg from './assets/backgrounds/winter.jpg';


export default function Page() {
    const { loading, weatherData } = useContext(WeatherContext);
    const [climateImg, setClimateImg] = useState("");

    function getClimateImg(climate) {
        switch (climate) {
            case "Rain":
                return RainyDayImg;
            case "Clouds":
                return ScatteredCloudsImg;
            case "Clear":
                return ClearSkyImg;
            case "Snow":
                return SnowImg;
            case "Thunder":
                return ThunderStormImg;
            case "Fog":
                return WinterImg;
            case "Haze":
                return FewCloudsImg;
            case "Mist":
                return MistImg;
        }
    }

    useEffect(() => {
        const bgImg = getClimateImg(weatherData.climate)
        setClimateImg(bgImg);
    }, [weatherData.climate])

    return (
        <>
            {
                loading.state ? (
                    <div className="flex bg-gray-200 rounded-md w-96 p-8 mt-14 mx-auto">
                        <p className="text-center text-3xl text-black">
                            {loading.message}
                        </p>
                    </div>
                ) : (

                    <div className="grid place-items-center h-screen  bg-cover bg-no-repeat"
                        style={{ backgroundImage: `url('${climateImg}')` }}
                    >
                        <Header />
                        <main>
                            <section className="container grid place-items-center h-screen mx-auto">
                                <WeatherBoard />
                            </section>
                        </main>
                    </div>

                )
            }

        </>
    )
}
