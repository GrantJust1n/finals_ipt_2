import { View, Text, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';
import { useCart } from '../cart/CartComp';
import { useRouter } from 'expo-router';

export default function CartScreen() {
  const router = useRouter();
  const { cart, addToCart, decrementQuantity, removeFromCart, totalPrice } = useCart();

  return (
    <SafeAreaView className="flex-1 bg-white pt-10">
      <View className="px-4 pb-4">
        <TouchableOpacity onPress={() => router.back()} className="mb-4">
          <Text className="text-blue-600 font-bold text-lg">← Back to Shop</Text>
        </TouchableOpacity>
        <Text className="text-3xl font-bold">Your Cart</Text>
      </View>
      
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        ListEmptyComponent={<Text className="text-gray-500 text-center mt-10">Your cart is empty.</Text>}
        renderItem={({ item }) => (
          <View className="flex-row items-center justify-between bg-gray-50 p-4 rounded-xl mb-3 border border-gray-100">
            
            <View className="flex-1">
              <Text className="font-bold text-lg">{item.name}</Text>
              <Text className="text-gray-500">${item.price} each</Text>
              <Text className="text-blue-600 font-bold mt-1">Subtotal: ${item.price * item.quantity}</Text>
            </View>

            <View className="items-end">
              <View className="flex-row items-center bg-white border border-gray-200 rounded-lg mb-2">
                <TouchableOpacity onPress={() => decrementQuantity(item.id)} className="px-3 py-1">
                  <Text className="font-bold text-xl">-</Text>
                </TouchableOpacity>
                <Text className="font-bold px-2">{item.quantity}</Text>
                <TouchableOpacity onPress={() => addToCart(item)} className="px-3 py-1">
                  <Text className="font-bold text-xl">+</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity onPress={() => removeFromCart(item.id)}>
                <Text className="text-red-500 font-semibold text-sm">Remove</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {cart.length > 0 && (
        <View className="border-t border-gray-200 p-6 bg-white pb-10">
          <View className="flex-row justify-between mb-4">
            <Text className="text-xl font-bold">Grand Total:</Text>
            <Text className="text-xl font-bold text-green-600">${totalPrice}</Text>
          </View>
          <TouchableOpacity className="bg-black py-4 rounded-xl items-center">
            <Text className="text-white font-bold text-lg">Proceed to Checkout</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}