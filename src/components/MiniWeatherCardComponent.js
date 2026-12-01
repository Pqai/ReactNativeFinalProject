import { Text, View, StyleSheet, Image, Dimensions } from "react-native";


const { width, height } = Dimensions.get("window");

//A smaller version of the main weather card meant for being displayed in the Flatlist when searching on the search screen
const MiniWeatherCardComponent = ({ city, country, temperature, image_url, navigateToPage }) => {
    //Mini cards for the flatlist display in the search screen
    return (
        <View style={styles.miniWeatherCard}>
            <View style={styles.innerInformationContainer}>

                <View style={styles.textInformationSide}>
                    <Text style={styles.cityNameText}>{city}</Text>
                    <Text style={styles.countryNameText}>{country}</Text>

                    <Text style={styles.temperatureText}>{temperature}</Text>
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
    miniWeatherCard: {
        padding: 5,
        marginVertical: 10,
        marginHorizontal: 5,
        width: width * 0.33 + 20,
        height: width * 0.22 + 20,
        flexDirection: "row"
    },
    textInformationSide: {
        marginVertical: 3,
        marginHorizontal: 2,
        flexDirection: "column",
        flex: 2,
        alignItems: "flex-start"
    },
    weatherIconSide: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    temperatureText: {
        marginTop: 5,
        fontSize: 20,
    },
    cityNameText: {
        fontSize: 12,
        marginVertical: 3,
    },
    countryNameText: {
        fontSize: 8,
        marginVertical: 1,
    },
    weatherIcon: {
        width: width * 0.33,
        height: (width * 0.33 * 7) / 9,
    },
    innerInformationContainer: {
        paddingVertical: 15,
        paddingHorizontal: 5
    }
})

export default MiniWeatherCardComponent;