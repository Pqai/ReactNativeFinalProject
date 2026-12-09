import React from "react";
import { Text, View, StyleSheet, Dimensions } from "react-native";


const { width, height } = Dimensions.get("window");

//Reusable cards to store other weather data on the WeatherDeatils screen such as humidity or visibility
const SplitDetailWeatherCardsComponent = ({ weatherDetailName, weatherDetails, secondWeatherDetailName, secondWeatherDetails }) => {

    //Special detail card for containers that show two sets of information that are related to each other
    return (
        <View style={styles.mainContainer}>
            <View style={[styles.textContainer, { alignItems: "flex-start" }]}>
                <Text style={styles.textInformation}>{weatherDetailName}</Text>
                <Text style={styles.textInformationData}>{weatherDetails}</Text>
            </View>

            <View style={[styles.textContainer, { alignItems: "flex-end" }]}>
                <Text style={styles.textInformation}>{secondWeatherDetailName}</Text>
                <Text style={styles.textInformationData}>{secondWeatherDetails}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#7d5883",
        borderRadius: 10,
        borderColor: "#7e6580",
        borderWidth: 5,

    },
    textContainer: {
        //marginHorizontal: 1,
        marginVertical: 5,
    },
    textInformation: {
        fontSize: 15,
        paddingBottom: 5
    },
    textInformationData: {
        fontSize: 15,
    }
});


export default SplitDetailWeatherCardsComponent;