import { useState, useEffect } from "react";
import WeatherLayer from "../api/WeatherLayer";
import { useNavigation } from "@react-navigation/native";


//This hook uses the geo location from UseGeolocatingApi to get the cities weather
//  and display the city, country, weather icon and temperature in the miniWeatherCard
//  where once presseed uses the data gotten from the api and displays said 
// data in the detail weather screen
const useDetailWeatherScreen = (measurementSystem) => {

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const navigation = useNavigation();

    const getCityWeather = async (item) => {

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
            console.error("Weather retrieval API error:", error);
            setError(error);
        } finally {
            setIsLoading(false);
        }
    }

    return [getCityWeather, isLoading, error];
};


export default useDetailWeatherScreen;