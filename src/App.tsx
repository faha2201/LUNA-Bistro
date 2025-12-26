import { useState } from 'react';
import { Toaster } from 'sonner@2.0.3';
import HomePage from './components/HomePage';
import MenuPage from './components/MenuPage';
import DishDetailPage from './components/DishDetailPage';
import DeliveryPage from './components/DeliveryPage';
import BookingPage from './components/BookingPage';
import AboutPage from './components/AboutPage';
import ContactsPage from './components/ContactsPage';

export type Page = 'home' | 'menu' | 'dish-detail' | 'delivery' | 'booking' | 'about' | 'contacts';

export interface DishItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'breakfast' | 'main' | 'dessert' | 'drink';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedDish, setSelectedDish] = useState<DishItem | null>(null);
  const [cart, setCart] = useState<Array<DishItem & { quantity: number }>>([]);

  const addToCart = (dish: DishItem) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === dish.id);
      if (existing) {
        return prev.map(item =>
          item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...dish, quantity: 1 }];
    });
  };

  const updateCartQuantity = (dishId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart(prev => prev.filter(item => item.id !== dishId));
    } else {
      setCart(prev =>
        prev.map(item => (item.id === dishId ? { ...item, quantity } : item))
      );
    }
  };

  const removeFromCart = (dishId: string) => {
    setCart(prev => prev.filter(item => item.id !== dishId));
  };

  const viewDish = (dish: DishItem) => {
    setSelectedDish(dish);
    setCurrentPage('dish-detail');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      {currentPage === 'home' && <HomePage setPage={setCurrentPage} />}
      {currentPage === 'menu' && <MenuPage setPage={setCurrentPage} viewDish={viewDish} />}
      {currentPage === 'dish-detail' && selectedDish && (
        <DishDetailPage
          dish={selectedDish}
          setPage={setCurrentPage}
          addToCart={addToCart}
        />
      )}
      {currentPage === 'delivery' && (
        <DeliveryPage
          setPage={setCurrentPage}
          cart={cart}
          updateQuantity={updateCartQuantity}
          removeFromCart={removeFromCart}
          addToCart={addToCart}
        />
      )}
      {currentPage === 'booking' && <BookingPage setPage={setCurrentPage} />}
      {currentPage === 'about' && <AboutPage setPage={setCurrentPage} />}
      {currentPage === 'contacts' && <ContactsPage setPage={setCurrentPage} />}
      <Toaster position="top-center" richColors />
    </div>
  );
}
