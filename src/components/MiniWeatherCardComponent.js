import { Text, View, StyleSheet, Image, Dimensions } from "react-native";


const { width, height } = Dimensions.get("window");

//A smaller version of the main weather card meant for being displayed in the Flatlist when searching on the search screen
const MiniWeatherCardComponent = ({ city, country, temperature, image_url, measurementSystem }) => {
    //Mini cards for the flatlist display in the search screen
    return (
        <View style={styles.miniWeatherCard}>

            <View style={styles.textInformationSide}>
                <Text style={styles.cityNameText}>{city}</Text>
                <Text style={styles.countryNameText}>{country}</Text>

                <Text style={styles.temperatureText}>{temperature}{measurementSystem === "metric" ? "°C" : "°F"}</Text>
            </View>

            <View style={styles.weatherIconSide}>
                <Image
                    style={styles.weatherIcon}
                    source={{ uri: `https://openweathermap.org/img/wn/${image_url}@2x.png` }}
                />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    miniWeatherCard: {
        padding: 5,
        width: width * 0.97,
        height: width * 0.38 + 20,
        flexDirection: "row",
        backgroundColor: "#88708c",
        borderRadius: 10,
        borderColor: "#7e6580",
        borderWidth: 5,

    },
    textInformationSide: {
        marginHorizontal: 2,
        flexDirection: "column",
        flex: 1,
        alignItems: "flex-start",
        justifyContent: "space-around"
    },
    weatherIconSide: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    temperatureText: {
        marginTop: 5,
        fontSize: 40,
    },
    cityNameText: {
        fontSize: 25,
        fontWeight: "bold"
    },
    countryNameText: {
        fontSize: 18,
        marginBottom: 25,
    },
    weatherIcon: {
        width: width * 0.44,
        height: (width * 0.44 * 7) / 9,
    },
});


export default MiniWeatherCardComponent;