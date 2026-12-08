import { useState, useEffect, useCallback } from "react";
import WeatherLayer from "../api/WeatherLayer";

//This hook is meant for when you want to automatically load a cities weather without user input
//To be used to automatically display a city on the homepage upon loading
//the app
const useYourCity = (item, measurementSystem) => {

    const [yourCity, setYourCity] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {

        const fetchYourCity = async () => {
            try {
                setIsLoading(true);
                setError(null);

                const weatherResponse = await WeatherLayer.get("/data/2.5/weather", {
                    params: {
                        lat: "51.0501",
                        lon: "-114.0853",
                        units: measurementSystem,
                    }
                });

                setYourCity(weatherResponse.data);
                console.log("Current measurement system", measurementSystem)
            } catch (error) {
                console.error("Weather retrieval API error:", error);
                setError(error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchYourCity();

    }, [measurementSystem]);

    return [yourCity, isLoading, error];
};

export default useYourCity;