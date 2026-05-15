import { View, Text, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { useCart } from '../cart/CartComp';
import { ProductUI } from '../components/ProducUI';
import { PRODUCTS } from '../asset/product';

export default function ShopScreen() {
  const router = useRouter();
  const { totalItems } = useCart();

  return (
    <SafeAreaView className="flex-1 bg-gray-50 pt-10">
      {/* Header */}
      <View className="flex-row justify-between items-center px-6 py-4 bg-white border-b border-gray-200">
        <Text className="text-2xl font-extrabold text-gray-900">GadgetStore</Text>
        <TouchableOpacity onPress={() => router.push('/cart')} className="bg-black px-5 py-2 rounded-full">
          <Text className="font-bold text-white">Cart ({totalItems})</Text>
        </TouchableOpacity>
      </View>

      {/* Products Grid */}
      <FlatList
        data={PRODUCTS}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 8, paddingVertical: 10 }}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        renderItem={({ item }) => <ProductUI product={item} />}
      />
    </SafeAreaView>
  );
}