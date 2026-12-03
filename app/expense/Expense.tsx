import { View, Text, TouchableOpacity, FlatList } from 'react-native';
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
import ExpenseCategory from '../../src/components/expense/ExpenseCategory';
import { expenseCategories } from '../../src/services/data/expenseCategories';
import { formatAmount } from '../../src/utils/formatAmount';
const Expense = () => {
    const { data: user, isLoading: userLoading, error: userError } = useUser()
    const { data: business, isLoading: businessLoading, error: businessError } = useBusiness(user?.id)
    const { data: expenses, isLoading: expenseLoading, error: expenseError } = useExpenses(business?.id)
    // render item
    const renderExpense = ({ item }: any) => {
        return (
            <ExpenseCard
                title={item.title}
                category={item.category}
                date={formatDate(item.expense_date, false)}
                amount={item.amount}
                currency={business?.currency}
            />
        )
    }

    // calculate expense 

    const totalExpenses = (expenses ?? []).reduce(
        (sum, expense) => sum + Number(expense.amount),
        0
    );

    const categoryBreakdown = expenseCategories
        .map(category => {
            const total = (expenses ?? [])
                .filter(expense => expense.category === category.name)
                .reduce(
                    (sum, expense) => sum + Number(expense.amount),
                    0
                );

            return {
                ...category,
                total,
                percentage: totalExpenses > 0
                    ? (total / totalExpenses) * 100
                    : 0,
            };
        })
        .filter(category => category.total > 0)
        .sort((a, b) => b.total - a.total);
    return (
        <SafeAreaView style={styles.container}>
            <TouchableOpacity
                activeOpacity={0.7}
                style={styles.floatingButton}
                onPress={() => router.push('addExpense/AddExpense')}
            >
                <Icon
                    name='plus'
                    type='Entypo'
                    color={Colors.surface}
                    size={wp(6)}
                />
            </TouchableOpacity>
            <Header title='Expenses' onPress={() => router.back()} />

                <View style={styles.ExpenseSection}>
                    <Text style={styles.expenseTitle}>Total Expenses</Text>
                    <Text style={styles.expenseAmount}>{business?.currency} {formatAmount(totalExpenses)}</Text>
                    <Text style={styles.expenseTitle}>{expenses?.length} expense enteries</Text>

                </View>
            {/* category breakdown */}




            <View style={styles.section}>
                
                    <FlatList
                        ListHeaderComponent={
                            <View style={styles.section}>
                                <Text style={styles.sectionTitle}>Category Breakdown</Text>

                                <View style={styles.categoryCard}>
                                    <View>
                                        {categoryBreakdown.map(category => (
                                            <ExpenseCategory
                                                key={category.id}
                                                category={category.name}
                                                amount={formatAmount(category.total)}
                                                percentage={category.percentage}
                                                currency={business?.currency}
                                            />
                                        ))}
                                    </View>

                                </View>

                         <Text style={styles.sectionTitle}>Expense History</Text>       
                            </View>
                            
                        }
                        contentContainerStyle={styles.containerStyle}
                        data={expenses}
                        renderItem={renderExpense}
                        keyExtractor={(item) => item.id}
                    />


            </View>


        </SafeAreaView>
    );
};

export default Expense;







