import { useContext, useEffect } from "react";
import { useState } from "react";
import { LocationContext } from "../context";

const useWeather = () => {
    const [loading, setLoading] = useState({
        state: false,
        message: ""
    });
    const [error, setError] = useState("");
    const [weatherData, setWeatherData] = useState({
        temperature: "",
        maxTemperature: "",
        minTemperature: "",
        humidity: "",
        cloudy: "",
        wind: "",
        time: "",
        location: "",
        longitude: "",
        latitude: "",
        climate: ""
    });

    const fetchWeatherData = async (latitude, longitude) => {
        try {
            setLoading({
                ...loading,
                state: true,
                message: "Fetching data..."
            })

            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${import.meta.env.VITE_WEATHER_API_KEY}&units=metric`);

            if (!response.ok) {
                throw new Error(`Fetching data is failed. ${response.status}`);
            }

            const data = await response.json();

            setWeatherData({
                ...weatherData,
                temperature: data?.main?.temp,
                maxTemperature: data?.main?.temp_min,
                minTemperature: data?.main?.temp_max,
                climate: data?.weather[0].main,
                humidity: data?.main?.humidity,
                cloudy: data?.clouds?.all,
                wind: data?.wind?.speed,
                time: data?.dt,
                location: data?.name,
                longitude: longitude,
                latitude: latitude
            });

        } catch (error) {
            setError(error);
        } finally {
            setLoading({
                ...loading,
                state: false,
                message: ""
            })
        }
    }

    const { selectedLocation } = useContext(LocationContext);





    useEffect(() => {

        if (selectedLocation.latitude && selectedLocation.longitude) {
            fetchWeatherData(selectedLocation.latitude, selectedLocation.longitude);
        } else {
            navigator.geolocation.getCurrentPosition((position) => {
                fetchWeatherData(position.coords.latitude, position.coords.longitude);
            });
        }


    }, [selectedLocation.latitude, selectedLocation.longitude])


    return {
        loading,
        error,
        weatherData
    }

}

export default useWeather;