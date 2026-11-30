import { useState, useEffect } from "react";
import WeatherLayer from "../api/WeatherLayer";

const useGelocatingApi = (searchCityKey) => {

    //This hook is to getthe geolocation of a searched city from the search bar

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchedCity, setSearchedCity] = useState([]);

    useEffect(() => {

        if (!searchCityKey?.trim()) {
            setSearchedCity([]);
            return;
        }

        const getApiData = async () => {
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

        getApiData();
    }, [searchCityKey]);

    return [searchedCity, setSearchedCity, isLoading, error];
}

export default useGelocatingApi;