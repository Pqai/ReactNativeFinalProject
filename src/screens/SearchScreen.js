import React, { useReducer, useState, useEffect } from 'react';
import { useRoute } from '@react-navigation/native';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View, Image, Dimensions } from "react-native";
import { SafeAreaView, SafeAreaProvider, SafeAreaInsetsContext, useSafeAreaInsets, } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

import SearchBarComponent from '../components/SearchBarComponent';
import MiniWeatherCardComponent from '../components/MiniWeatherCardComponent';
import TopBarLogoComponent from '../components/TopBarLogoComponent';
import useGelocatingApi from '../hooks/useGeolocatingApi';
import { useMeasurementSystemContext } from '../hooks/useMeasurementSystem';


const SearchScreen = () => {

    const insets = useSafeAreaInsets();

    const { measurementSystem } = useMeasurementSystemContext();
    const [search, setSearch] = useState('');
    const [searchedCity, searchCities, isSearching, searchError] = useGelocatingApi(measurementSystem);

    const navigation = useNavigation();

    return (
        <View style={[styles.MainContainer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
            <TopBarLogoComponent />

            <SearchBarComponent
                term={search}
                onChangeTerm={setSearch}
                searchCity={() => searchCities(search)}
            />

            <FlatList
                data={searchedCity}
                keyExtractor={(item) => `${item.coord.lat}-${item.coord.lon}`}
                renderItem={({ item }) => (
                    <View
                        style={styles.miniWeatherCard}
                    >
                        <TouchableOpacity
                            onPress={() => navigation.navigate("DetailedWeather", {
                                weatherData: item
                            })}
                        >
                            <MiniWeatherCardComponent
                                city={item.name}
                                country={item.sys.country}
                                temperature={item.main.temp}
                                image_url={item.weather[0].icon}
                            />
                        </TouchableOpacity>
                    </View>
                )}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    MainContainer: {
        padding: 10,
        flex: 1,
        alignItems: "center",
        justifyContent: "space-around"
    },
    miniWeatherCard: {
        margin: 10,
    }
});


export default SearchScreen;