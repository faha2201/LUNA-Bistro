import { Page } from '../App';
import Header from './Header';
import Footer from './Footer';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Clock, Zap, Leaf, Star } from 'lucide-react';

interface HomePageProps {
  setPage: (page: Page) => void;
}

export default function HomePage({ setPage }: HomePageProps) {
  return (
    <div className="min-h-screen">
      <Header setPage={setPage} currentPage="home" />

      {/* Hero Section */}
      <section className="relative h-[90vh] mt-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1764358868789-400fb3d39fb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcmVzdGF1cmFudCUyMGludGVyaW9yJTIwZGFya3xlbnwxfHx8fDE3NjY3MjU2MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="LUNA Bistro Interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[rgba(15,23,42,0.7)] to-[rgba(15,23,42,0.5)]" />
        </div>

        <div className="relative h-full flex flex-col items-center justify-center text-center text-white px-6">
          <h1 className="font-['Playfair_Display',serif] text-7xl mb-6">LUNA Bistro</h1>
          <p className="font-['Inter',sans-serif] text-2xl max-w-3xl mb-12 leading-relaxed">
            Когда не приходится выбирать между вкусным, быстрым и красивым
          </p>
          <div className="flex gap-6">
            <button
              onClick={() => setPage('booking')}
              className="bg-[#D4B88C] text-[#0F172A] px-8 py-4 rounded-lg font-['Inter',sans-serif] font-semibold text-lg hover:bg-[#c4a87c] transition-all hover:scale-105"
            >
              Забронировать столик
            </button>
            <button
              onClick={() => setPage('delivery')}
              className="bg-white text-[#0F172A] px-8 py-4 rounded-lg font-['Inter',sans-serif] font-semibold text-lg hover:bg-gray-100 transition-all hover:scale-105"
            >
              Заказать доставку
            </button>
          </div>
        </div>
      </section>

      {/* Why LUNA Bistro */}
      <section className="py-24 px-10">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="font-['Playfair_Display',serif] text-5xl text-[#0F172A] text-center mb-16">
            Почему LUNA Bistro
          </h2>
          <div className="grid grid-cols-3 gap-12">
            <FeatureCard
              icon={<Clock className="w-12 h-12" />}
              title="Завтраки весь день"
              description="Наслаждайтесь вашими любимыми завтраками в любое время дня"
            />
            <FeatureCard
              icon={<Zap className="w-12 h-12" />}
              title="Быстро и красиво"
              description="Качественная подача блюд и быстрое обслуживание"
            />
            <FeatureCard
              icon={<Leaf className="w-12 h-12" />}
              title="Местные продукты"
              description="Используем только свежие локальные ингредиенты"
            />
          </div>
        </div>
      </section>

      {/* Food Gallery */}
      <section className="py-24 px-10 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="font-['Playfair_Display',serif] text-5xl text-[#0F172A] text-center mb-16">
            Наши блюда
          </h2>
          <div className="grid grid-cols-4 gap-6">
            <GalleryImage src="https://images.unsplash.com/photo-1643356866184-b753f7c8da08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwYnJlYWtmYXN0JTIwcGxhdGV8ZW58MXx8fHwxNzY2NjkyMDA2fDA&ixlib=rb-4.1.0&q=80&w=1080" />
            <GalleryImage src="https://images.unsplash.com/photo-1682377651820-0234f2abec85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwcGFzdGF8ZW58MXx8fHwxNzY2NzI1NjA3fDA&ixlib=rb-4.1.0&q=80&w=1080" />
            <GalleryImage src="https://images.unsplash.com/photo-1705755402973-009b7877a0f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwc3RlYWslMjBkaW5uZXJ8ZW58MXx8fHwxNzY2NjUwMjYwfDA&ixlib=rb-4.1.0&q=80&w=1080" />
            <GalleryImage src="https://images.unsplash.com/photo-1763633923820-29c3dfa50946?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwc2FsbW9uJTIwZGlzaHxlbnwxfHx8fDE3NjY3MjU2MDh8MA&ixlib=rb-4.1.0&q=80&w=1080" />
            <GalleryImage src="https://images.unsplash.com/photo-1579523609295-1ef35e6bd1c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwc2FsYWQlMjBwbGF0ZXxlbnwxfHx8fDE3NjY3MjU2MDl8MA&ixlib=rb-4.1.0&q=80&w=1080" />
            <GalleryImage src="https://images.unsplash.com/photo-1700628110601-074c7991fc6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwc291cCUyMGJvd2x8ZW58MXx8fHwxNzY2NzI1NjA5fDA&ixlib=rb-4.1.0&q=80&w=1080" />
            <GalleryImage src="https://images.unsplash.com/photo-1679312218307-acd274358fa0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwZGVzc2VydCUyMGNha2V8ZW58MXx8fHwxNzY2NzI1NjA4fDA&ixlib=rb-4.1.0&q=80&w=1080" />
            <GalleryImage src="https://images.unsplash.com/photo-1714385905983-6f8e06fffae1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aXJhbWlzdSUyMGRlc3NlcnR8ZW58MXx8fHwxNzY2Njg4NzMyfDA&ixlib=rb-4.1.0&q=80&w=1080" />
          </div>
        </div>
      </section>

      {/* Popular Dishes */}
      <section className="py-24 px-10">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="font-['Playfair_Display',serif] text-5xl text-[#0F172A] text-center mb-16">
            Популярные блюда
          </h2>
          <div className="grid grid-cols-3 gap-8">
            <DishCard
              image="https://images.unsplash.com/photo-1705755402973-009b7877a0f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwc3RlYWslMjBkaW5uZXJ8ZW58MXx8fHwxNzY2NjUwMjYwfDA&ixlib=rb-4.1.0&q=80&w=1080"
              name="Стейк рибай"
              description="Сочный говяжий стейк с овощами гриль"
              price="8500"
              rating={5}
              onClick={() => setPage('menu')}
            />
            <DishCard
              image="https://images.unsplash.com/photo-1763633923820-29c3dfa50946?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwc2FsbW9uJTIwZGlzaHxlbnwxfHx8fDE3NjY3MjU2MDh8MA&ixlib=rb-4.1.0&q=80&w=1080"
              name="Лосось на гриле"
              description="Филе лосося с лимонным соусом"
              price="6500"
              rating={5}
              onClick={() => setPage('menu')}
            />
            <DishCard
              image="https://images.unsplash.com/photo-1682377651820-0234f2abec85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwcGFzdGF8ZW58MXx8fHwxNzY2NzI1NjA3fDA&ixlib=rb-4.1.0&q=80&w=1080"
              name="Паста карбонара"
              description="Классическая итальянская паста"
              price="3500"
              rating={5}
              onClick={() => setPage('menu')}
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
      <div className="text-[#D4B88C] mb-4">{icon}</div>
      <h3 className="font-['Playfair_Display',serif] text-2xl text-[#0F172A] mb-3">{title}</h3>
      <p className="font-['Inter',sans-serif] text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}

function GalleryImage({ src }: { src: string }) {
  return (
    <div className="aspect-square overflow-hidden rounded-lg group cursor-pointer">
      <img
        src={src}
        alt="Dish"
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
    </div>
  );
}

function DishCard({ image, name, description, price, rating, onClick }: {
  image: string;
  name: string;
  description: string;
  price: string;
  rating: number;
  onClick: () => void;
}) {
  return (
    <div onClick={onClick} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer group">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center gap-1 mb-2">
          {Array.from({ length: rating }).map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-[#D4B88C] text-[#D4B88C]" />
          ))}
        </div>
        <h3 className="font-['Playfair_Display',serif] text-2xl text-[#0F172A] mb-2">{name}</h3>
        <p className="font-['Inter',sans-serif] text-gray-600 mb-4">{description}</p>
        <p className="font-['Inter',sans-serif] font-bold text-xl text-[#D4B88C]">{price} ₸</p>
      </div>
    </div>
  );
}
