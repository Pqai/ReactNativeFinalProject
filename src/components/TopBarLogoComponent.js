import { View, StyleSheet, Image } from "react-native";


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