import { useState, useEffect } from "react";
import WeatherLayer from "../api/WeatherLayer";

const useGelocatingApi = () => {

    //This hook is to get the geolocation of a searched city from the search bar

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

            const response = await WeatherLayer.get("/geo/1.0/direct", {
                params: {
                    q: searchCityKey,
                    limit: 3,
                }
            });

            setSearchedCity(response.data);

            console.log("Search completed");

        } catch (error) {
            console.error("Geolocating API error:", error);
        } finally {
            setIsLoading(false);
        }
    };
    return [searchedCity, searchCities, isLoading, error];
};



export default useGelocatingApi;