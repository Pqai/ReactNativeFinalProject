import { View, StyleSheet, TouchableOpacity } from "react-native";
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from "@react-navigation/native";


const BackButtonComponent = () => {
    const navigation = useNavigation();

    if (!navigation.canGoBack()) {
        return null;
    }

    return (
        <View>
            <TouchableOpacity
                style={styles.backButtonContainer}
                onPress={() => navigation.goBack()}
            >
                <Ionicons name="arrow-back-sharp" size={24} color="black" />
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    backButtonContainer: {
        margin: 5,
        width: 25,
        height: 25,
        justifyContent: "center",
        alignItems: "center"
    },
});


export default BackButtonComponent;