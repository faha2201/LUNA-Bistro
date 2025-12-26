import { useState } from 'react';
import { Page, DishItem } from '../App';
import Header from './Header';
import Footer from './Footer';
import { dishes } from '../data/dishes';
import { Plus, Minus, Trash2, ShoppingCart } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface DeliveryPageProps {
  setPage: (page: Page) => void;
  cart: Array<DishItem & { quantity: number }>;
  updateQuantity: (dishId: string, quantity: number) => void;
  removeFromCart: (dishId: string) => void;
  addToCart: (dish: DishItem) => void;
}

export default function DeliveryPage({ setPage, cart, updateQuantity, removeFromCart, addToCart }: DeliveryPageProps) {
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formData, setFormData] = useState({
    phone: '',
    address: '',
    comment: ''
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.phone || !formData.address) {
      toast.error('Пожалуйста, заполните обязательные поля');
      return;
    }
    setOrderPlaced(true);
    toast.success('Заказ успешно оформлен!');
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen">
        <Header setPage={setPage} currentPage="delivery" />
        <div className="pt-32 pb-24 px-10">
          <div className="max-w-[800px] mx-auto text-center">
            <div className="bg-white rounded-2xl p-12 shadow-lg">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h1 className="font-['Playfair_Display',serif] text-4xl text-[#0F172A] mb-4">
                Заказ оформлен!
              </h1>
              <p className="font-['Inter',sans-serif] text-gray-600 text-lg mb-8">
                Ваш заказ принят и будет доставлен в течение 45-60 минут.
                <br />
                Мы свяжемся с вами по телефону {formData.phone}
              </p>
              <button
                onClick={() => {
                  setOrderPlaced(false);
                  setPage('home');
                }}
                className="bg-[#D4B88C] text-[#0F172A] px-8 py-4 rounded-lg font-['Inter',sans-serif] font-semibold hover:bg-[#c4a87c] transition-colors"
              >
                Вернуться на главную
              </button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header setPage={setPage} currentPage="delivery" />

      <div className="pt-32 pb-24 px-10">
        <div className="max-w-[1400px] mx-auto">
          <h1 className="font-['Playfair_Display',serif] text-6xl text-[#0F172A] text-center mb-12">
            Доставка
          </h1>

          <div className="grid grid-cols-3 gap-8">
            {/* Menu List */}
            <div className="col-span-2 space-y-6">
              <h2 className="font-['Playfair_Display',serif] text-3xl text-[#0F172A] mb-6">
                Меню
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {dishes.map(dish => (
                  <MenuDishCard key={dish.id} dish={dish} addToCart={addToCart} />
                ))}
              </div>
            </div>

            {/* Cart & Checkout */}
            <div className="space-y-6">
              {/* Cart */}
              <div className="bg-white rounded-xl p-6 shadow-lg sticky top-24">
                <div className="flex items-center gap-2 mb-6">
                  <ShoppingCart className="w-6 h-6 text-[#D4B88C]" />
                  <h2 className="font-['Playfair_Display',serif] text-2xl text-[#0F172A]">
                    Корзина
                  </h2>
                </div>

                {cart.length === 0 ? (
                  <p className="text-gray-500 font-['Inter',sans-serif] text-center py-8">
                    Корзина пуста
                  </p>
                ) : (
                  <>
                    <div className="space-y-4 mb-6">
                      {cart.map(item => (
                        <CartItem
                          key={item.id}
                          item={item}
                          updateQuantity={updateQuantity}
                          removeFromCart={removeFromCart}
                        />
                      ))}
                    </div>

                    <div className="border-t border-gray-200 pt-4 mb-6">
                      <div className="flex justify-between items-center">
                        <span className="font-['Inter',sans-serif] font-bold text-xl">Итого:</span>
                        <span className="font-['Inter',sans-serif] font-bold text-2xl text-[#D4B88C]">
                          {total} ₸
                        </span>
                      </div>
                    </div>

                    {/* Checkout Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label className="block font-['Inter',sans-serif] text-sm font-medium text-gray-700 mb-2">
                          Телефон *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+7 (___) ___-__-__"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg font-['Inter',sans-serif] focus:outline-none focus:ring-2 focus:ring-[#D4B88C]"
                        />
                      </div>

                      <div>
                        <label className="block font-['Inter',sans-serif] text-sm font-medium text-gray-700 mb-2">
                          Адрес доставки *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          placeholder="Улица, дом, квартира"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg font-['Inter',sans-serif] focus:outline-none focus:ring-2 focus:ring-[#D4B88C]"
                        />
                      </div>

                      <div>
                        <label className="block font-['Inter',sans-serif] text-sm font-medium text-gray-700 mb-2">
                          Комментарий
                        </label>
                        <textarea
                          value={formData.comment}
                          onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                          placeholder="Дополнительная информация"
                          rows={3}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg font-['Inter',sans-serif] focus:outline-none focus:ring-2 focus:ring-[#D4B88C] resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-[#D4B88C] text-[#0F172A] py-4 rounded-lg font-['Inter',sans-serif] font-semibold text-lg hover:bg-[#c4a87c] transition-all hover:scale-105"
                      >
                        Оформить заказ
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

function MenuDishCard({ dish, addToCart }: { dish: DishItem; addToCart: (dish: DishItem) => void }) {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow">
      <div className="aspect-video overflow-hidden">
        <img src={dish.image} alt={dish.name} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <h3 className="font-['Playfair_Display',serif] text-lg text-[#0F172A] mb-1">
          {dish.name}
        </h3>
        <p className="font-['Inter',sans-serif] text-sm text-gray-600 mb-3 line-clamp-2">
          {dish.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="font-['Inter',sans-serif] font-bold text-lg text-[#D4B88C]">
            {dish.price} ₸
          </span>
          <button
            onClick={() => {
              addToCart(dish);
              toast.success(`${dish.name} добавлено`);
            }}
            className="bg-[#D4B88C] text-[#0F172A] px-4 py-2 rounded-lg font-['Inter',sans-serif] text-sm font-medium hover:bg-[#c4a87c] transition-colors"
          >
            Добавить
          </button>
        </div>
      </div>
    </div>
  );
}

function CartItem({
  item,
  updateQuantity,
  removeFromCart
}: {
  item: DishItem & { quantity: number };
  updateQuantity: (id: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
}) {
  return (
    <div className="flex items-start gap-3 pb-4 border-b border-gray-100">
      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
      <div className="flex-1">
        <h3 className="font-['Inter',sans-serif] font-medium text-sm text-[#0F172A] mb-1">
          {item.name}
        </h3>
        <p className="font-['Inter',sans-serif] text-sm text-[#D4B88C] mb-2">{item.price} ₸</p>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-2 py-1">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="text-gray-600 hover:text-[#D4B88C]"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-['Inter',sans-serif] font-medium w-6 text-center">
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="text-gray-600 hover:text-[#D4B88C]"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <button
            onClick={() => removeFromCart(item.id)}
            className="text-red-500 hover:text-red-600"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
