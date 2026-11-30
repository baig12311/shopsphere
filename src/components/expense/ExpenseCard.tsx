import { View, Text, StyleSheet } from 'react-native';
import Colors from '../../constants/colors';
import fonts, { fontSize } from '../../constants/typography';
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp
} from "react-native-responsive-screen";
import Icon from '../common/Icon';
interface props {
    title: string
    category: string
    date: string
    amount: string | number
    currency?:string
}
const ExpenseCard: React.FC<props> = ({ title, category, date, amount, currency}) => {
    return (
        <View style={styles.container}>
            <View style={styles.icon}>
                <Icon
                name='wallet-outline'
                type='Ionicons'
                color={Colors.primary}
                size={wp(5)}
                />
            </View>
            <View style={styles.textContainer}>
                <Text style={styles.titleText}>{title}</Text>
                <Text style={[styles.textCategory, {marginBottom: hp(1)}]}>{category}</Text>
                <Text style={styles.textCategory}>{date}</Text>
            </View>


            <Text style={styles.textAmount}>{currency} -{amount.toLocaleString()}</Text>
        </View>
    );
};


const styles = StyleSheet.create({
    container: {
        //borderWidth:2,
        flexDirection: 'row',
        elevation: 1,
        marginBottom: hp(2),
        backgroundColor: Colors.surface,
        borderRadius: wp(2),
        padding: wp(3),
        alignItems: 'center'
    },
    icon:{
        width: wp(10),
        height:wp(10),
        borderRadius: wp(5),
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.background,
        alignSelf: 'flex-start'
    },
    textContainer: {
        flex: 1,
        marginLeft: wp(3)
    },
    titleText: {
        fontFamily: fonts.bold,
        fontSize: fontSize.text,
        color: Colors.text,
        marginBottom: hp(0.2)

    },
    textCategory: {
        fontFamily: fonts.medium,
        fontSize: fontSize.smallText,
        color: Colors.textSecondary,

    },
    textAmount: {
        fontFamily: fonts.bold,
        fontSize: fontSize.text,
        color: Colors.error,

    },
});

export default ExpenseCard;
