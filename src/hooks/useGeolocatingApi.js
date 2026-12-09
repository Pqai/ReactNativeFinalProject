import { useState } from "react";
import WeatherLayer from "../api/WeatherLayer";


const useGelocatingApi = (measurementSystem) => {

    //This hook is to get the geolocation of a searched city from the search bar
    //Then to get the cities weather and display the city, country,
    //weather icon and temperature in the miniWeatherCard
    //where once presseed uses the data gotten from the api and displays said 
    //data in the detail weather screen

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchedCity, setSearchedCity] = useState([]);

    const searchCities = async (searchCityKey) => {

        if (!searchCityKey?.trim()) {
            setSearchedCity([]);
            return;
        }

        try {
            setIsLoading(true);
            setError(null);

            //First API call that converts a city name into lon and lat using OpenWeather GeoCoding API 
            const response = await WeatherLayer.get("/geo/1.0/direct", {
                params: {
                    q: searchCityKey,
                    limit: 3,
                }
            });

            if (response.data.length === 0) {
                setSearchedCity([]);
                setError("No locations found. Please search again");
            }

            //Second API call that takes the lon and lat and uses it to grab a cities weather 
            const weatherResults = await Promise.all(
                response.data.map(async (location) => {
                    const weatherResponse = await WeatherLayer.get("/data/2.5/weather", {
                        params: {
                            lat: location.lat,
                            lon: location.lon,
                            units: measurementSystem,
                        }
                    });
                    return weatherResponse.data;
                })
            );

            setSearchedCity(weatherResults);

            console.log("Search for cities and their weather completed");

        } catch (error) {
            console.error("Geolocating API error:", error);
            setError(error);
        } finally {
            setIsLoading(false);
        }
    };
    return [searchedCity, searchCities, isLoading, error];
};


export default useGelocatingApi;