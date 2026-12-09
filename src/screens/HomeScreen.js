import { StyleSheet, Text, TouchableOpacity, View, Dimensions } from "react-native";
import { useSafeAreaInsets, } from 'react-native-safe-area-context';

import MainWeatherCardComponent from '../components/MainWeatherCardComponent';
import SearchBarComponent from '../components/SearchBarComponent';
import TopBarLogoComponent from '../components/TopBarLogoComponent';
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

            {isLoading && (
                <Text style={styles.loadingText}>Loading</Text>
            )}

            {error && (
                <Text style={styles.errorText}>Unable to get your cities weather. Please reload.</Text>
            )}

            {!isLoading && !error && yourCity && (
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
    },
    HeaderText: {
        fontSize: 40,
        fontWeight: "bold",
        flex: 3,
    },
    HeaderContainer: {
        height: (width * 0.4 * 7) / 9,
        flexDirection: "row",
        marginTop: 30,
        marginBottom: 15,
    },
    TheMainDeco: {
        flexDirection: "column",
        paddingVertical: 5,
        flex: 3,
        justifyContent: "center",
    },
    DashLine: {
        backgroundColor: "#646363",
        width: "100%",
        height: 1,
        marginVertical: 30
    },
    EmptyBlock: {
        flex: 1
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
});


export default HomeScreen;