import { StyleSheet } from "react-native";
import fonts, { fontSize } from "../../src/constants/typography";
import Colors from "../../src/constants/colors";
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp
} from "react-native-responsive-screen";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
        padding: wp(3)
    },
    sectionTitle: {
        fontFamily: fonts.bold,
        fontSize: fontSize.subHeading,
        color: Colors.text,
        marginBottom: hp(0.5)
    },
    buttonContainer: {
        paddingVertical: hp(2),
        flexDirection: 'row',
        gap: 20
        //justifyContent: 'space-between',
    },
    orderTrackcontainer: {
        width: '100%',
        padding: wp(4),
        borderRadius: wp(3),
        backgroundColor: Colors.surface,
        borderWidth: 1,
        borderColor: Colors.surface,
        elevation: 1,
    },
    statusButtonContainer: {
        flexDirection: 'row',
        gap: 10
    },
    cancelText: {
        fontFamily: fonts.semiBold,
        color: Colors.error,
        fontSize: fontSize.text,
    },
    cancelContainer: {
        flexDirection: 'row',
        gap: 10,
        borderWidth:1,
        borderColor:Colors.error,
        padding: wp(3),
        borderRadius: wp(2),
        backgroundColor: Colors.errorLight,
        alignItems: 'center'
    },
    button:{
        flex:1,
    }

});

export default styles;