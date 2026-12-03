import { supabase } from '../lib/supabase';
import { Order } from '../types/orderTypes';


// export const getOrders = async (
//     businessId: string
// ): Promise<Order[]> => {
//     const { data, error } = await supabase
//         .from('orders')
//         .select(`
//             *,
//             customer:customers (
//                 name,
//                 phone
//             )
                
//         `)
//         .eq('business_id', businessId)
//         .order('created_at', { ascending: false });

//     if (error) {
//         throw new Error(error.message);
//     }

//     return data;
// };


export const getOrders = async (
    businessId: string
): Promise<Order[]> => {
    const { data, error } = await supabase
        .from('orders')
        .select(`
            *,
            customer:customers (
                name,
                phone
            ),
            order_items (
                quantity,
                unit_cost
            )
        `)
        .eq('business_id', businessId)
        .order('created_at', { ascending: false });

    if (error) {
        throw new Error(error.message);
    }

    return data;
};








export const getOrderById = async (orderId: string) => {
    const { data, error } = await supabase
        .from('orders')
        .select(`
            *,
            customer:customers (
                name,
                phone
            ),
            order_items (
                id,
                quantity,
                unit_price,
                product:products (
                    name
                )
            )
        `)
        .eq('id', orderId)
        .single();

    if (error) {
        throw new Error(error.message);
    }

    return data;
};