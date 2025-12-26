import { Page, DishItem } from '../App';
import Header from './Header';
import Footer from './Footer';
import { ArrowLeft, ShoppingCart } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface DishDetailPageProps {
  dish: DishItem;
  setPage: (page: Page) => void;
  addToCart: (dish: DishItem) => void;
}

export default function DishDetailPage({ dish, setPage, addToCart }: DishDetailPageProps) {
  const handleAddToCart = () => {
    addToCart(dish);
    toast.success(`${dish.name} добавлено в корзину`);
  };

  return (
    <div className="min-h-screen">
      <Header setPage={setPage} currentPage="menu" />

      <div className="pt-32 pb-24 px-10">
        <div className="max-w-[1200px] mx-auto">
          <button
            onClick={() => setPage('menu')}
            className="flex items-center gap-2 text-gray-600 hover:text-[#D4B88C] transition-colors mb-8 font-['Inter',sans-serif]"
          >
            <ArrowLeft className="w-5 h-5" />
            Назад к меню
          </button>

          <div className="grid grid-cols-2 gap-12">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="aspect-square rounded-xl overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="aspect-square rounded-lg overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
                  />
                </div>
                <div className="aspect-square rounded-lg overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
                  />
                </div>
                <div className="aspect-square rounded-lg overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="flex flex-col">
              <span className="text-sm text-gray-500 font-['Inter',sans-serif] mb-2">
                {dish.category === 'breakfast' && 'Завтрак'}
                {dish.category === 'main' && 'Основное блюдо'}
                {dish.category === 'dessert' && 'Десерт'}
                {dish.category === 'drink' && 'Напиток'}
              </span>

              <h1 className="font-['Playfair_Display',serif] text-5xl text-[#0F172A] mb-6">
                {dish.name}
              </h1>

              <p className="font-['Inter',sans-serif] text-gray-600 text-lg leading-relaxed mb-8">
                {dish.description}
              </p>

              <div className="bg-[#FAF7F2] rounded-lg p-6 mb-8">
                <p className="text-sm text-gray-500 font-['Inter',sans-serif] mb-2">Цена</p>
                <p className="font-['Inter',sans-serif] font-bold text-4xl text-[#D4B88C]">
                  {dish.price} ₸
                </p>
              </div>

              <div className="flex gap-4 mt-auto">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-[#D4B88C] text-[#0F172A] py-4 rounded-lg font-['Inter',sans-serif] font-semibold text-lg hover:bg-[#c4a87c] transition-all hover:scale-105 flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Добавить в доставку
                </button>
                <button
                  onClick={() => setPage('menu')}
                  className="flex-1 bg-white text-[#0F172A] py-4 rounded-lg font-['Inter',sans-serif] font-semibold text-lg border-2 border-gray-300 hover:border-[#D4B88C] transition-all"
                >
                  Вернуться к меню
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
