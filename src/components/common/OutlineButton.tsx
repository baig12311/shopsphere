import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import Colors from '../../constants/colors';
import fonts, { fontSize } from '../../constants/typography';
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp
} from 'react-native-responsive-screen';
interface props {
    title: string
    onPress?: () => void
    isLoading?: boolean
    disabled?: boolean
    isSimple?:boolean
}
const OutlineButton: React.FC<props> = ({ title, onPress, isLoading, disabled, isSimple}) => {
    return (
        <TouchableOpacity
            style={[styles.container,
            isLoading && { backgroundColor: Colors.textMuted },
            {borderColor: isSimple ? Colors.primary : Colors.error},
            disabled && { backgroundColor: Colors.textMuted }
            ]}
            activeOpacity={0.7}
            onPress={onPress}
            disabled={isLoading || disabled}
        >
            {
                isLoading ? (<ActivityIndicator size='small' color={Colors.primary} />) : (
                    <Text style={[styles.text,
                    disabled && { color: Colors.textSecondary }, 
                    {color: isSimple ? Colors.primary : Colors.error}
                    ]}>{title}</Text>

                )
            }
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: wp(2),
        height: hp(5),
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.error
    },
    text: {
        fontFamily: fonts.semiBold,
        fontSize: fontSize.text,
    }
});

//make this component available to the app
export default OutlineButton;
