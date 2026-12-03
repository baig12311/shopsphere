import { StyleSheet } from "react-native";
import fonts, { fontSize } from "../../src/constants/typography";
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
    },
    section: {
        //marginBottom: hp(2)
        //borderWidth:1
    },

    sectionTitle: {
        fontFamily: fonts.bold,
        fontSize: fontSize.subHeading,
        marginBottom: hp(1),
        color: Colors.text
    },
    categoryCard: {
        backgroundColor: Colors.surface,
        borderRadius: wp(2),
        padding: wp(3),
        elevation: 1,
        marginBottom:hp(2)
    },
    containerStyle:{
        flexGrow: 1, 
        paddingBottom: hp(30)
    },
    ExpenseSection: {
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: wp(2),
        padding: wp(3),
        marginBottom:hp(2)
    },
    expenseTitle:{
        fontFamily: fonts.medium,
        fontSize: fontSize.text,
        color: Colors.textSecondary
    },
    expenseAmount:{
        fontFamily: fonts.bold,
        fontSize: fontSize.largeHeading,
        color: Colors.primary,
    }
});
export default styles;



