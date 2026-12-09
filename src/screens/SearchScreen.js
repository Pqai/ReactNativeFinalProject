import React, { useState } from 'react';
import { FlatList, StyleSheet, TouchableOpacity, View, Text, Dimensions } from "react-native";
import { useSafeAreaInsets, } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

import SearchBarComponent from '../components/SearchBarComponent';
import MiniWeatherCardComponent from '../components/MiniWeatherCardComponent';
import TopBarLogoComponent from '../components/TopBarLogoComponent';
import useGelocatingApi from '../hooks/useGeolocatingApi';
import { useMeasurementSystemContext } from '../hooks/useMeasurementSystem';


const { width, height } = Dimensions.get("window");


const SearchScreen = () => {

    const insets = useSafeAreaInsets();

    const { measurementSystem } = useMeasurementSystemContext();
    const [search, setSearch] = useState('');
    const [searchedCity, searchCities, isLoading, error] = useGelocatingApi(measurementSystem);

    const navigation = useNavigation();

    return (
        <View style={[styles.MainContainer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
            <TopBarLogoComponent />

            <SearchBarComponent
                term={search}
                onChangeTerm={setSearch}
                searchCity={() => searchCities(search)}
            />

            {isLoading && (
                <Text style={styles.loadingText}>Loading</Text>
            )}

            {error && (
                <Text style={styles.errorText}>Unable to get your searched cities weather. Please try again.</Text>
            )}

            {!isLoading && !error && searchedCity.length > 0 && (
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
                                    measurementSystem={measurementSystem}
                                />
                            </TouchableOpacity>
                        </View>
                    )}
                />
            )}

            {!isLoading && !error && searchedCity.length === 0 && (
                <View>
                    <Text style={styles.guidingText}>Search a city to find out its weather</Text>

                    <View style={styles.decoBox}>{/**Colour Box*/}</View>
                </View>
            )}
        </View>
    )
};

const styles = StyleSheet.create({
    MainContainer: {
        padding: 5,
        flex: 1,
        alignItems: "center",
    },
    miniWeatherCard: {
        marginTop: 20,
    },
    errorText: {
        fontSize: 20,
        textAlign: "center",
        marginVertical: 20,
        color: "#fa3939",
    },
    loadingText: {
        fontSize: 20,
        textAlign: "center",
        marginVertical: 20,
    },
    guidingText: {
        fontSize: 50,
        fontWeight: "bold",
        textAlign: "center",
        marginVertical: 80,
    },
    decoBox: {
        backgroundColor: "#88708c",
        height: "100%",
        width: width * 1,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
    },
});


export default SearchScreen;