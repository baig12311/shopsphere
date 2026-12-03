// import { View, Text, StyleSheet } from 'react-native';
// import Colors from '../../constants/colors';
// import fonts, { fontSize } from '../../constants/typography';
// import {
//     widthPercentageToDP as wp,
//     heightPercentageToDP as hp
// } from "react-native-responsive-screen";
// import Icon from '../common/Icon';

// interface props{
//     category:string
//     percentage:number
//     amount: number | string
//     currency?: string
// }
// const ExpenseCategory:React.FC<props> = ({category, percentage, amount, currency}) => {
//     return (
//         <View style={styles.container}>
//             {/* <Text>{category}</Text>
//             <Text>{percentage.toFixed(2)}%</Text>
//             <Text>{amount}</Text> */}

//             <View style={styles.headerRow}>
//                 <Text>{category}</Text>
//                 <Text>{currency} {amount}</Text>

//             </View>
//         </View>
//     );
// };


// const styles = StyleSheet.create({
//     container: {
//         borderWidth: 1,
//     },
//     headerRow:{
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//     }
// });

// export default ExpenseCategory;







import { View, Text, StyleSheet } from 'react-native';
import Colors from '../../constants/colors';
import fonts, { fontSize } from '../../constants/typography';
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp
} from "react-native-responsive-screen";
import Icon from '../common/Icon';

interface props {
    category: string;
    percentage: number;
    amount: number | string;
    currency?: string;
}

const ExpenseCategory: React.FC<props> = ({
    category,
    percentage,
    amount,
    currency
}) => {
    return (
        <View style={styles.container}>

            <View style={styles.headerRow}>
                <Text style={styles.category}>{category}</Text>

                <Text style={styles.amount}>
                    {currency} {amount}
                </Text>
            </View>

            <View style={styles.progressBackground}>
                <View
                    style={[
                        styles.progressFill,
                        { width: `${Math.min(Math.max(percentage, 0), 100)}%` }
                    ]}
                />
            </View>

            <Text style={styles.percentage}>
                {percentage.toFixed(1)}%
            </Text>

        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: hp(2),
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: hp(1),
    },
    category: {
        fontFamily: fonts.medium,
        fontSize: fontSize.text,
        color: Colors.text,
    },
    amount: {
        fontFamily: fonts.medium,
        fontSize: fontSize.text,
        color: Colors.text,
    },
    progressBackground: {
        height: hp(0.8),
        backgroundColor: Colors.border,
        borderRadius: 10,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: Colors.primary,
        borderRadius: 10,
    },
    percentage: {
        fontFamily: fonts.medium,
        fontSize: fontSize.extraSmallText,
        color: Colors.textSecondary,
        textAlign: 'right',
        marginTop: hp(0.5),
    },
});

export default ExpenseCategory;
