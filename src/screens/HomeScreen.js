import React, { useEffect, useReducer, useState, useContext } from 'react';
import { useRoute } from '@react-navigation/native';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View, Image, Dimensions } from "react-native";
import { SafeAreaView, SafeAreaProvider, SafeAreaInsetsContext, useSafeAreaInsets, } from 'react-native-safe-area-context';

import MainWeatherCardComponent from '../components/MainWeatherCardComponent';
import SearchBarComponent from '../components/SearchBarComponent';
import TopBarLogoComponent from '../components/TopBarLogoComponent';
import useGelocatingApi from '../hooks/useGeolocatingApi';
import { useMeasurementSystemContext } from '../hooks/useMeasurementSystem';
import useYourCity from '../hooks/useYourCity';

const { width, height } = Dimensions.get("window");

const HomeScreen = ({ navigation }) => {

    const insets = useSafeAreaInsets();

    const { measurementSystem, setMeasurementSystem } = useMeasurementSystemContext();
    const [yourCity, isLoading, error] = useYourCity(measurementSystem);


    function changeMeasurements() {
        setMeasurementSystem(previousState => previousState === "metric" ? "imperial" : "metric");
    }

    //https://api.openweathermap.org/data/2.5/weather?lat=51.0501&lon=-114.0853&appid={API key}
    return (
        <View style={[styles.MainContainer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
            <TopBarLogoComponent />

            <SearchBarComponent />

            <View style={styles.HeaderContainer}>
                <View style={styles.TheMainDeco}>
                    <Text style={styles.HeaderText}>Your Weather</Text>
                    <View style={styles.DashLine}>{/**Dash Line that act slik an underline for the header*/}</View>
                </View>

                <View style={styles.EmptyBlock}>{/** Empty Block to allow open styling needed in the wireframe*/}</View>
            </View>

            {yourCity && (
                <TouchableOpacity
                    onPress={() => navigation.navigate("DetailedWeather", {
                        weatherData: yourCity
                    })}
                >
                    <MainWeatherCardComponent
                        city={yourCity.name}
                        country={yourCity.sys.country}
                        temperature={yourCity.main.temp}
                        image_url={yourCity.weather[0].icon}
                        measurementSystem={measurementSystem}
                        changeMeasurements={changeMeasurements}
                        showMeasurementToggle={true}
                    />
                </TouchableOpacity>
            )}

        </View>
    )
}

const styles = StyleSheet.create({
    MainContainer: {
        padding: 10,
        flex: 1,
        //alignItems: "center",
    },
    HeaderText: {
        fontSize: 40,
        fontWeight: "bold",
        flex: 3,

    },
    HeaderContainer: {
        flex: 1,
        height: width * 2,
        flexDirection: "row",
        //marginVertical: 20,
        //marginHorizontal: 10,
    },
    DashLine: {
        backgroundColor: "#000000",
        width: "100%",
        height: 1,
        //marginVertical: 5
    },
    EmptyBlock: {
        flex: 1
    },
    TheMainDeco: {
        flexDirection: "column",
        //alignContent: "flex-start"
        alignItems: "flex-start",
        paddingVertical: 5,
        flex: 3
    },

})

export default HomeScreen;

/**
 * 
 * {
    "coord": {
        "lon": 10.99,
        "lat": 44.34
    },
    "weather": [
        {
            "id": 802,
            "main": "Clouds",
            "description": "scattered clouds",
            "icon": "03n"
        }
    ],
    "base": "stations",
    "main": {
        "temp": 277.71,
        "feels_like": 274.86,
        "temp_min": 277.71,
        "temp_max": 277.71,
        "pressure": 1001,
        "humidity": 86,
        "sea_level": 1001,
        "grnd_level": 938
    },
    "visibility": 97,
    "wind": {
        "speed": 3.37,
        "deg": 205,
        "gust": 8.57
    },
    "clouds": {
        "all": 39
    },
    "dt": 1795039160,
    "sys": {
        "type": 2,
        "id": 2011351,
        "country": "IT",
        "sunrise": 1794982539,
        "sunset": 1795016817
    },
    "timezone": 3600,
    "id": 3163858,
    "name": "Zocca",
    "cod": 200
}
 */