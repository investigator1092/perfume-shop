'use client';
import { useState, useEffect, createContext, useContext } from 'react';

// カートアイテムの型定義
interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  variant?: string;
}

// カートコンテキストの型定義
interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getCartItemsCount: () => number;
}

// カートコンテキストの作成
const CartContext = createContext<CartContextType | undefined>(undefined);

// カートプロバイダーコンポーネント
export function CartProvider({ children }: { children: React.ReactNode }) {
  // カートアイテムの状態管理
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // 初期化時にローカルストレージからカート情報を読み込み
  useEffect(() => {
    // ブラウザ環境でのみ実行
    if (typeof window !== 'undefined') {
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        try {
          const parsedCart = JSON.parse(savedCart);
          setCartItems(parsedCart);
          console.log('カートをローカルストレージから復元:', parsedCart);
        } catch (error) {
          console.error('Failed to parse cart data:', error);
          localStorage.removeItem('cart');
        }
      }
    }
    setIsInitialized(true);
  }, []);

  // カート情報が変更されたらローカルストレージに保存
  useEffect(() => {
    if (isInitialized && typeof window !== 'undefined') {
      localStorage.setItem('cart', JSON.stringify(cartItems));
      console.log('カートをローカルストレージに保存:', cartItems);
    }
  }, [cartItems, isInitialized]);

  // カートにアイテムを追加
  const addToCart = (item: Omit<CartItem, 'quantity'>) => {
    console.log('Adding to cart:', item); // デバッグログ
    setCartItems(prevItems => {
      const existingItem = prevItems.find(prevItem => prevItem.id === item.id);
      console.log('Previous cart items:', prevItems); // デバッグログ
      console.log('Existing item:', existingItem); // デバッグログ
      
      if (existingItem) {
        // 既存のアイテムがある場合は数量を増やす
        const updatedItems = prevItems.map(prevItem =>
          prevItem.id === item.id
            ? { ...prevItem, quantity: prevItem.quantity + 1 }
            : prevItem
        );
        console.log('Updated cart items (quantity increased):', updatedItems); // デバッグログ
        return updatedItems;
      } else {
        // 新しいアイテムを追加
        const newItems = [...prevItems, { ...item, quantity: 1 }];
        console.log('Updated cart items (new item added):', newItems); // デバッグログ
        return newItems;
      }
    });
  };

  // カートからアイテムを削除
  const removeFromCart = (itemId: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
  };

  // アイテムの数量を更新
  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === itemId ? { ...item, quantity } : item
      )
    );
  };

  // カートを空にする
  const clearCart = () => {
    console.log('カートをクリアします');
    setCartItems([]);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('cart');
    }
  };

  // 合計金額を計算
  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  // カート内のアイテム数を取得
  const getCartItemsCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  // コンテキストの値
  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice,
    getCartItemsCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// カートフック
export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
