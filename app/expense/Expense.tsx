import { View, Text, TouchableOpacity, FlatList} from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import styles from './ExpenseStyle';
import Header from '../../src/components/common/Header';
import Icon from '../../src/components/common/Icon';
import Colors from '../../src/constants/colors';
import { useUser } from '../../src/hooks/useUser';
import { useBusiness } from '../../src/hooks/useBusiness';
import { useExpenses } from '../../src/hooks/useExpense';
import ExpenseCard from '../../src/components/expense/ExpenseCard';
import { formatDate } from '../../src/services/formatDate';
const Expense = () => {
    const {data: user, isLoading: userLoading, error: userError} =useUser()
    const {data: business, isLoading: businessLoading, error: businessError} =useBusiness(user?.id)
    const {data: expenses, isLoading: expenseLoading, error: expenseError} =useExpenses(business?.id)
    // render item
    const renderExpense =({item}:any)=>{
        return(
            <ExpenseCard
            title={item.title}
            category={item.category}
            date={formatDate(item.expense_date, false)}
            amount={item.amount}
            currency={business?.currency}
            />
        )
    }
    return (
        <SafeAreaView style={styles.container}>
            <TouchableOpacity 
            activeOpacity={0.7}
            style={styles.floatingButton}
            onPress={()=>router.push('addExpense/AddExpense')}
            >
                <Icon
                name='plus'
                type='Entypo'
                color={Colors.surface}
                size={wp(6)}
                />
            </TouchableOpacity>
            <Header title='Expenses' onPress={() => router.back()} />

                <FlatList
                data={expenses}
                renderItem={renderExpense}
                keyExtractor={(item)=>item.id}
                />
        </SafeAreaView>
    );
};

export default Expense;







