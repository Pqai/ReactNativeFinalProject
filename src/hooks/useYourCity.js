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

        if (!item?.lat == null || !item?.lon == null) {
            return;
        }

        const fetchYourCity = async () => {
            try {
                setIsLoading(true);
                setError(null);
                const weatherResponse = await WeatherLayer.get("/data/2.5", {
                    params: {
                        lat: item.data.lat,
                        lon: item.data.lon,
                        units: measurementSystem,
                    }
                });

                setYourCity(weatherResponse.data);

            } catch (error) {
                console.error("Weather retrieval API error:", error);
                setError(error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchYourCity();

    }, [item?.lat, item?.lon, measurementSystem]);

    return [yourCity, isLoading, error];
};

export default useYourCity;
/**
 * const getCityWeather = async (item) => {
 
         try {
             const weatherResponse = await WeatherLayer.get("/data/2.5/weather", {
                 params: {
                     lat: item.lat,
                     lon: item.lon,
                     units: measurementSystem,
                 }
             });
 
             navigation.navigate("DetailedWeather", {
                 weatherData: weatherResponse.data
             })
 
         } catch (error) {
             console.error("Weather retrieval API error:", error)
         }
     }
 
     return [getCityWeather, isLoading, error];
 }
 */