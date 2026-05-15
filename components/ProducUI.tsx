// components/ProductUI.tsx
import { View, Text, TouchableOpacity, Image } from 'react-native'; // <-- Import Image here
import { Product } from '../asset/product'; 
import { useCart } from '../cart/CartComp';

export const ProductUI = ({ product }: { product: Product }) => {
  const { addToCart } = useCart();

  return (
    <View className="flex-1 bg-white p-4 m-2 rounded-2xl shadow-sm border border-gray-200">
{/*       
      { }
      <Image 
        source={product.image} 
        className="w-full h-32 rounded-xl mb-3"
        resizeMode="cover" 
      /> */}
      
      { }
      <Text className="text-lg font-bold text-gray-800" numberOfLines={1}>
        {product.name}
      </Text>
      <Text className="text-blue-600 font-black text-xl mt-1 mb-4">
        ${product.price}
      </Text>
      
      { }
      <TouchableOpacity 
        onPress={() => addToCart(product)}
        className="bg-black py-3 rounded-xl items-center mt-auto"
      >
        <Text className="text-white font-bold text-base">Add to Cart</Text>
      </TouchableOpacity>
      
    </View>
  );
};