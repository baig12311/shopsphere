import { StyleSheet } from "react-native";
import Colors from "../../src/constants/colors";
import { widthPercentageToDP as wp,
    heightPercentageToDP as hp
} from "react-native-responsive-screen"; 
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
        padding: wp(3)
    },
    floatingButton:{
        position: 'absolute',
        bottom: 50,
        right: 25,
        width: wp(15),
        height: wp(15),
        borderRadius: wp(15),
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.primary,
        zIndex: 99
    }
});
export default styles;



