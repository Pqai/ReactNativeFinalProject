import React from "react";
import { Text, View, StyleSheet, TouchableOpacity, Image, Dimensions } from "react-native";


const { width, height } = Dimensions.get("window");

//The Big weather card displayed on the home menu and detailed weather screen
const MainWeatherCardComponent = ({ city, country, temperature, measurementSystem, changeMeasurements, image_url, showMeasurementToggle = false }) => {


    //put this in a touchableopacity on the home screen.
    return (
        <View style={styles.container}>
            <View style={styles.innerInformationContainer}>

                <View style={styles.textInformationSide}>
                    <Text style={styles.cityName}>{city}</Text>
                    <Text style={styles.countryName}>{country}</Text>

                    <Text style={styles.temperatureInfo}>{temperature} {measurementSystem === "metric" ? "°C" : "°F"}</Text>

                    {showMeasurementToggle && (
                        <TouchableOpacity
                            style={styles.switchMeasurementsButton}
                            onPress={changeMeasurements}
                        >
                            <Text style={styles.measurementSystemText}>{measurementSystem === "metric" ? "Celsius" : "Fahrenheit"}</Text>
                        </TouchableOpacity>
                    )}

                </View>

                <View style={styles.weatherIconSide}>
                    <Image
                        style={styles.weatherIcon}
                        source={{ uri: `https://openweathermap.org/img/wn/${image_url}@2x.png` }}
                    />
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        //flex: 1,
        //margin: 20,
        //flexDirection: "row",
        //padding: 10,
        height: (width * 0.98 * 7) / 9,
        width: width * 0.98,
        backgroundColor: "#7d5883",
        borderRadius: 10,
        marginVertical: 5,
        borderColor: "#7e6580",
        borderWidth: 5,
        alignSelf: "center",
    },
    textInformationSide: {
        flex: 2.5,
        flexDirection: "column",
        justifyContent: "center",
    },
    weatherIconSide: {
        flex: 1.5,
        alignItems: "center",
        justifyContent: "center"
    },
    weatherIcon: {
        width: width * 0.65,
        height: (width * 0.65 * 4) / 6,
        marginRight: 50,
    },
    cityName: {
        fontSize: 25,
    },
    countryName: {
        fontSize: 20,

    },
    temperatureInfo: {
        fontSize: 40,

    },
    switchMeasurementsButton: {
        borderRadius: 10,
        borderWidth: 2,
        borderColor: "#000000",
        width: width * 0.33 + 20,
        alignItems: "center",
        justifyContent: "center",
    },
    measurementSystemText: {
        fontSize: 20
    },
    innerInformationContainer: {
        paddingVertical: 15,
        paddingHorizontal: 5,
        flexDirection: "row",
        flex: 1
    }
});


export default MainWeatherCardComponent;