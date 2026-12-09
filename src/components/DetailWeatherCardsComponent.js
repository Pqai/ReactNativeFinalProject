import React from "react";
import { Text, View, StyleSheet, Dimensions } from "react-native";


const { width, height } = Dimensions.get("window");

//Reusable cards to store other weather data on the WeatherDeatils screen such as humidity or visibility
const DetailWeatherCardsComponent = ({ weatherDetailName, weatherDetails }) => {

    return (
        <View style={styles.mainContainer}>
            <View style={styles.textContainer}>
                <Text style={styles.textInformation}>{weatherDetailName}</Text>
                <Text style={styles.textInformationData}>{weatherDetails}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        flexDirection: "column",
        width: width * 0.10,
        height: (width * 0.30),
        justifyContent: "center",
        alignItems: "flex-start",
        backgroundColor: "#7d5883",
        borderRadius: 10,
        borderColor: "#7e6580",
        borderWidth: 5,

    },
    textContainer: {
        marginHorizontal: 2,
        marginVertical: 5,
    },
    textInformation: {
        fontSize: 10,
    },
    textInformationData: {
        fontSize: 25,
    }
});


export default DetailWeatherCardsComponent;