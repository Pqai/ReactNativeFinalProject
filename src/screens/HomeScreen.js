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
        //flex: 0.5,
        height: (width * 0.4 * 7) / 9,
        flexDirection: "row",
        //marginVertical: 20,
        //marginHorizontal: 10,
        //justifyContent: "center"
    },
    TheMainDeco: {
        flexDirection: "column",
        //alignContent: "center",
        //alignItems: "center",
        paddingVertical: 5,
        flex: 3,

        justifyContent: "center",
    },
    DashLine: {
        backgroundColor: "#000000",
        width: "100%",
        height: 1,
        marginVertical: 30
    },
    EmptyBlock: {
        flex: 1
    },
});


export default HomeScreen;