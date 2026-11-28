import { useState, useEffect, useCallback } from "react";
import WeatherLayer from "../api/WeatherLayer";

//This hook is meant for when you want to automatically load a cities weather without user input
//To be used to automatically display a city on the homepage upon loading
//the app
const useYourCity = (item) => {

    const [yourCity, setYourCity] = useState([]);

    const fetchYourCity = useCallback(async (url) => {
        try {
            const weatherResponse = await WeatherLayer.get("/data/2.5", {
                params: {
                    lat: city.data.lat,
                    lon: city.data.lon,
                    units: measurementSystem,
                }
            });



        } catch (error) {
            console.error("Weather retrieval API error:", error)
        }
    })

}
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