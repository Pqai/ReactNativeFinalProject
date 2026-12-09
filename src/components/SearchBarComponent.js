import React from "react";
import { Text, View, StyleSheet, TouchableOpacity, TextInput, Dimensions } from "react-native";
import BackButtonComponent from "./BackButtonComponent";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { useNavigation } from "@react-navigation/native";


const { width, height } = Dimensions.get("window");

const SearchBarComponent = ({ search, onChangeTerm, searchCity }) => {

    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            {/**Navigating to a previous screen (Detailed -> Search -> Home) on home dissappears*/}
            <BackButtonComponent />

            {/**Where users write what city they wish to search */}
            <TextInput
                style={styles.searchBar}
                placeholder="Enter location"
                value={search}
                onChangeText={onChangeTerm}
                onFocus={() => navigation.navigate("Search")}
            />

            {/**When Pressed will finally send an api call to search a cities weather so that constant api calls are not made*/}
            <TouchableOpacity
                style={styles.backButtonContainer}
                onPress={searchCity}>
                <FontAwesome5 name="search" size={24} color="black" />
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        backgroundColor: "#a47ea2",
        borderRadius: 50,
        width: width * 0.95,
        height: (width * 0.8 * 4) / 20,
        justifyContent: "flex-start",
        alignItems: "center",
        paddingHorizontal: 10,
    },
    searchBar: {
        flex: 1,
        fontSize: 20,
        fontWeight: "bold",
        paddingHorizontal: 10,
    },
    backButtonContainer: {
        margin: 5,
        width: 20,
        height: 20,
        justifyContent: "center",
        alignItems: "center",
    }
});


export default SearchBarComponent;