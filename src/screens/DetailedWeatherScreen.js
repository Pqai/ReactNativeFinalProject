import React, { useReducer, useState } from 'react';
import { useRoute } from '@react-navigation/native';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View, Image, Dimensions } from "react-native";
import { SafeAreaView, SafeAreaProvider, SafeAreaInsetsContext, useSafeAreaInsets, } from 'react-native-safe-area-context';

import SearchBarComponent from '../components/SearchBarComponent';
import MainWeatherCardComponent from '../components/MainWeatherCardComponent';
import DetailWeatherCardsComponent from '../components/DetailWeatherCardsComponent';
import TopBarLogoComponent from '../components/TopBarLogoComponent';
import SplitDetailWeatherCardsComponent from '../components/SplitDetailWeatherCardsComponent';
import { useMeasurementSystemContext } from '../hooks/useMeasurementSystem';


//Converts Unix time from open weather api into standard 24 hour time keeping units 
const ConvertUnixTime = (unixTime) => {
    return new Date(unixTime * 1000).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });
};

//Adds km to any data point that needs it or if imperial miles
//Open weather by default returns meters for visibility
const ConvertMetersToKm = (data, measurementSystem) => {

    //Returns km if metric
    if (measurementSystem === "metric") {
        return `${(data * 0.001).toFixed(2)} km`;
    } else {
        //Returns miles if imperial
        return `${(data / 1609.34708789).toFixed(2)} miles`;
    }
};

//Adding % to any data that requires it 
const AddPercentage = (data) => {
    return (`${data} %`);
};

//Adds the kPa unit of measurement to any data that requires it
const AddKpa = (data) => {
    return (`${(data / 10).toFixed(1)} kPa`);
};

const DetailedWeatherScreen = ({ route }) => {

    const { weatherData } = route.params;

    const { measurementSystem } = useMeasurementSystemContext();

    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.MainContainer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
            <TopBarLogoComponent />
            <SearchBarComponent />

            <MainWeatherCardComponent
                city={weatherData.name}
                country={weatherData.sys.country}
                temperature={weatherData.main.temp}
                image_url={weatherData.weather[0].icon}
                measurementSystem={measurementSystem}
            />
            <View style={styles.weatherCardGrid}>
                <DetailWeatherCardsComponent
                    weatherDetailName={"Pressure"}
                    weatherDetails={AddKpa(weatherData.main.pressure)}
                />
                <DetailWeatherCardsComponent
                    weatherDetailName={"Humidity"}
                    weatherDetails={AddPercentage(weatherData.main.humidity)}
                />
            </View>

            <View style={styles.weatherCardGrid}>
                <DetailWeatherCardsComponent
                    weatherDetailName={"Visibility"}
                    weatherDetails={ConvertMetersToKm(
                        weatherData.visibility,
                        measurementSystem
                    )}
                />
                <SplitDetailWeatherCardsComponent
                    weatherDetailName={"Sunrise"}
                    weatherDetails={ConvertUnixTime(weatherData.sys.sunrise)}

                    secondWeatherDetailName={"Sunset"}
                    secondWeatherDetails={ConvertUnixTime(weatherData.sys.sunset)}
                />
            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    MainContainer: {
        padding: 10,
        flex: 1,
    },
    weatherCardGrid: {
        paddingVertical: 5,
        flexDirection: "row",
        //flex: 4
        //padding
        gap: 10,
    }
});


export default DetailedWeatherScreen;