import { useState } from 'react';
import { Page, DishItem } from '../App';
import Header from './Header';
import Footer from './Footer';
import { dishes } from '../data/dishes';

interface MenuPageProps {
  setPage: (page: Page) => void;
  viewDish: (dish: DishItem) => void;
}

export default function MenuPage({ setPage, viewDish }: MenuPageProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'breakfast' | 'main' | 'dessert' | 'drink'>('all');

  const filteredDishes = activeCategory === 'all' 
    ? dishes 
    : dishes.filter(dish => dish.category === activeCategory);

  return (
    <div className="min-h-screen">
      <Header setPage={setPage} currentPage="menu" />

      <div className="pt-32 pb-24 px-10">
        <div className="max-w-[1400px] mx-auto">
          <h1 className="font-['Playfair_Display',serif] text-6xl text-[#0F172A] text-center mb-12">
            Меню
          </h1>

          {/* Category Filter */}
          <div className="flex justify-center gap-4 mb-16">
            <CategoryButton
              active={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              label="Все блюда"
            />
            <CategoryButton
              active={activeCategory === 'breakfast'}
              onClick={() => setActiveCategory('breakfast')}
              label="Завтраки"
            />
            <CategoryButton
              active={activeCategory === 'main'}
              onClick={() => setActiveCategory('main')}
              label="Основные блюда"
            />
            <CategoryButton
              active={activeCategory === 'dessert'}
              onClick={() => setActiveCategory('dessert')}
              label="Десерты"
            />
            <CategoryButton
              active={activeCategory === 'drink'}
              onClick={() => setActiveCategory('drink')}
              label="Напитки"
            />
          </div>

          {/* Dishes Grid */}
          <div className="grid grid-cols-3 gap-8">
            {filteredDishes.map(dish => (
              <DishCard key={dish.id} dish={dish} onClick={() => viewDish(dish)} />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

function CategoryButton({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-3 rounded-lg font-['Inter',sans-serif] font-medium transition-all ${
        active
          ? 'bg-[#D4B88C] text-[#0F172A]'
          : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
      }`}
    >
      {label}
    </button>
  );
}

function DishCard({ dish, onClick }: { dish: DishItem; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer group"
    >
      <div className="aspect-[4/3] overflow-hidden relative">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <div className="p-6">
        <h3 className="font-['Playfair_Display',serif] text-2xl text-[#0F172A] mb-2">
          {dish.name}
        </h3>
        <p className="font-['Inter',sans-serif] text-gray-600 mb-4 line-clamp-2">
          {dish.description}
        </p>
        <div className="flex items-center justify-between">
          <p className="font-['Inter',sans-serif] font-bold text-xl text-[#D4B88C]">
            {dish.price} ₸
          </p>
          <span className="text-sm text-gray-500 font-['Inter',sans-serif]">
            {dish.category === 'breakfast' && 'Завтрак'}
            {dish.category === 'main' && 'Основное'}
            {dish.category === 'dessert' && 'Десерт'}
            {dish.category === 'drink' && 'Напиток'}
          </span>
        </div>
      </div>
    </div>
  );
}
