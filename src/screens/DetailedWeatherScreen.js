import React, { useReducer, useState } from 'react';
import { useRoute } from '@react-navigation/native';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View, Image, Dimensions } from "react-native";
import { SafeAreaView, SafeAreaProvider, SafeAreaInsetsContext, useSafeAreaInsets, } from 'react-native-safe-area-context';

import SearchBarComponent from '../components/SearchBarComponent';
import MainWeatherCardComponent from '../components/MainWeatherCardComponent';
import DetailWeatherCardsComponent from '../components/DetailWeatherCardsComponent';
import TopBarLogoComponent from '../components/TopBarLogoComponent';
import SplitDetailWeatherCardsComponent from '../components/SplitDetailWeatherCardsComponent';

const DetailedWeatherScreen = ({ route }) => {

    const { weatherData } = route.params;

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
            />
            <View style={styles.weatherCardGrid}>
                <DetailWeatherCardsComponent
                    weatherDetailName={"Pressure"}
                    weatherDetails={weatherData.main.pressure}
                />
                <DetailWeatherCardsComponent
                    weatherDetailName={"Humidity"}
                    weatherDetails={weatherData.main.humidity}
                />
            </View>

            <View style={styles.weatherCardGrid}>
                <DetailWeatherCardsComponent
                    weatherDetailName={"Visibility"}
                    weatherDetails={weatherData.humidity}
                />
                <SplitDetailWeatherCardsComponent
                    weatherDetailName={"Sunrise"}
                    weatherDetails={(weatherData.sys.sunrise)}

                    secondWeatherDetailName={"Sunset"}
                    secondWeatherDetails={(weatherData.sys.sunset)}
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