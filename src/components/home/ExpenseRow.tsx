
import { View, Text, StyleSheet,Image} from 'react-native';
import fonts, { fontSize } from '../../constants/typography';
import Colors from '../../constants/colors';
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp
} from 'react-native-responsive-screen';
import Icon from '../common/Icon';

interface props{
    title:string
    info:string | number
    iconName:string
    iconType: string
    iconColor:string
    currency?:string
}
const ExpenseRow:React.FC<props>= ({title, info, iconName, iconType, iconColor, currency}) => {
    return (
        <View style={styles.container}>
            <Icon
            name={iconName}
            type={iconType}
            color={iconColor}
            size={wp(5)}
            />
            <Text style={[styles.titleText, {flex:1, marginLeft: wp(3)}]}>{title}</Text>
            <Text style={styles.titleText}>{currency} {info}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingVertical: hp(1),
        flexDirection: 'row',
        alignItems: 'center'
    },
    titleText:{
        fontFamily: fonts.medium,
        fontSize: fontSize.text,
        color: Colors.text
    }
});


export default ExpenseRow;
