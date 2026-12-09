import React from "react";
import { View, StyleSheet, TouchableOpacity, Image, Dimensions } from "react-native";
import BackButtonComponent from "./BackButtonComponent";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';


const { width, height } = Dimensions.get("window");

//The dedicated row at the top of every screen to display a logo image
const TopBarLogoComponent = () => {

    return (
        <View style={styles.container}>
            <Image
                style={styles.logoContainer}
                source={require('../../assets/globeLogo.png')}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        //flex: 1,
        flexDirection: "row",
        alignItems: "flex-start",
        justifyContent: "flex-start",
        width: "100%",
    },
    logoContainer: {
        width: 50,
        height: 55,
        marginVertical: 4,
    },
});


export default TopBarLogoComponent;