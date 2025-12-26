import { Page } from '../App';
import Header from './Header';
import Footer from './Footer';
import { Star, Users, Award, Clock } from 'lucide-react';

interface AboutPageProps {
  setPage: (page: Page) => void;
}

export default function AboutPage({ setPage }: AboutPageProps) {
  return (
    <div className="min-h-screen">
      <Header setPage={setPage} currentPage="about" />

      {/* Hero Section */}
      <section className="relative h-[60vh] mt-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1593536488177-1eb3c2d4e3d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXN0cm8lMjBjb3p5JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY2NzI1NjEwfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="LUNA Bistro Interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[rgba(15,23,42,0.6)] to-[rgba(15,23,42,0.4)]" />
        </div>

        <div className="relative h-full flex items-center justify-center text-center text-white px-6">
          <h1 className="font-['Playfair_Display',serif] text-7xl">О LUNA Bistro</h1>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 px-10">
        <div className="max-w-[900px] mx-auto">
          <p className="font-['Inter',sans-serif] text-xl text-gray-700 leading-relaxed mb-6">
            LUNA Bistro — это уютное пространство в самом сердце Алматы, где премиальная кухня встречается с домашней атмосферой. Мы создали место, где можно насладиться изысканными блюдами в непринужденной обстановке.
          </p>
          <p className="font-['Inter',sans-serif] text-xl text-gray-700 leading-relaxed mb-6">
            Наша философия проста: свежие локальные продукты, профессиональные повара и искренняя забота о каждом госте. Мы верим, что хорошая еда должна быть доступной и приятной для всех.
          </p>
          <p className="font-['Inter',sans-serif] text-xl text-gray-700 leading-relaxed">
            В LUNA Bistro вы найдете завтраки в любое время дня, авторские блюда от шеф-повара и уютную атмосферу для встреч с друзьями или деловых обедов.
          </p>
        </div>
      </section>

      {/* Facts Section */}
      <section className="py-24 px-10 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="font-['Playfair_Display',serif] text-5xl text-[#0F172A] text-center mb-16">
            Факты о нас
          </h2>
          <div className="grid grid-cols-4 gap-8">
            <FactCard
              icon={<Users className="w-10 h-10" />}
              title="Средний чек"
              value="3500 ₸"
            />
            <FactCard
              icon={<Award className="w-10 h-10" />}
              title="Кухня"
              value="Европейская"
            />
            <FactCard
              icon={<Clock className="w-10 h-10" />}
              title="Часы работы"
              value="8:00 - 23:00"
            />
            <FactCard
              icon={<Star className="w-10 h-10" />}
              title="Рейтинг"
              value="4.9 / 5.0"
            />
          </div>
        </div>
      </section>

      {/* Interior Gallery */}
      <section className="py-24 px-10">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="font-['Playfair_Display',serif] text-5xl text-[#0F172A] text-center mb-16">
            Наш интерьер
          </h2>
          <div className="grid grid-cols-3 gap-6">
            <GalleryImage src="https://images.unsplash.com/photo-1593536488177-1eb3c2d4e3d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXN0cm8lMjBjb3p5JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY2NzI1NjEwfDA&ixlib=rb-4.1.0&q=80&w=1080" />
            <GalleryImage src="https://images.unsplash.com/photo-1764358868789-400fb3d39fb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcmVzdGF1cmFudCUyMGludGVyaW9yJTIwZGFya3xlbnwxfHx8fDE3NjY3MjU2MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080" />
            <GalleryImage src="https://images.unsplash.com/photo-1640703935937-5e6ec134977d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwdGFibGUlMjBzZXR0aW5nfGVufDF8fHx8MTc2NjcyNTYxMHww&ixlib=rb-4.1.0&q=80&w=1080" />
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 px-10 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="font-['Playfair_Display',serif] text-5xl text-[#0F172A] text-center mb-16">
            Отзывы гостей
          </h2>
          <div className="grid grid-cols-3 gap-8">
            <ReviewCard
              name="Анна Смирнова"
              rating={5}
              text="Прекрасное место! Очень вкусная еда и уютная атмосфера. Особенно понравился стейк и десерты. Обязательно вернемся!"
            />
            <ReviewCard
              name="Марат Жумабаев"
              rating={5}
              text="Отличный ресторан для деловых встреч и семейных ужинов. Качественное обслуживание и достойная кухня. Рекомендую!"
            />
            <ReviewCard
              name="Елена Петрова"
              rating={5}
              text="Моё любимое место для завтраков! Можно прийти в любое время и насладиться свежими блюдами. Персонал очень приветливый."
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function FactCard({ icon, title, value }: { icon: React.ReactNode; title: string; value: string }) {
  return (
    <div className="bg-[#FAF7F2] rounded-xl p-8 text-center">
      <div className="text-[#D4B88C] flex justify-center mb-4">{icon}</div>
      <p className="font-['Inter',sans-serif] text-sm text-gray-600 mb-2">{title}</p>
      <p className="font-['Playfair_Display',serif] text-2xl text-[#0F172A]">{value}</p>
    </div>
  );
}

function GalleryImage({ src }: { src: string }) {
  return (
    <div className="aspect-[4/3] overflow-hidden rounded-lg group cursor-pointer">
      <img
        src={src}
        alt="Interior"
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
    </div>
  );
}

function ReviewCard({ name, rating, text }: { name: string; rating: number; text: string }) {
  return (
    <div className="bg-[#FAF7F2] rounded-xl p-8">
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-[#D4B88C] text-[#D4B88C]" />
        ))}
      </div>
      <p className="font-['Inter',sans-serif] text-gray-700 leading-relaxed mb-6">"{text}"</p>
      <p className="font-['Inter',sans-serif] font-semibold text-[#0F172A]">{name}</p>
    </div>
  );
}
