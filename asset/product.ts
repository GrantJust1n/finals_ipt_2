import { ImageSourcePropType } from 'react-native';

export interface Product {
  id: string;
  name: string;
  price: number;

  // image: ImageSourcePropType; 
}

export const PRODUCTS: Product[] = [
  { 
    id: '1', 
    name: 'Classic Sneakers', 
    price: 85
    
    // image: require('../assets/sneakers.jpg')
  },
  { 
    id: '2', 
    name: 'Smart Watch', 
    price: 199, 

    // image: require('../assets/watch.jpg') 
  },
  { 
    id: '3', 
    name: 'Wireless Earbuds', 
    price: 120, 

    // image: require('../assets/earbuds.jpg') 
  },
  { 
    id: '4', 
    name: 'Leather Wallet', 
    price: 45, 

    // image: require('../assets/wallet.jpg') 
  },
];