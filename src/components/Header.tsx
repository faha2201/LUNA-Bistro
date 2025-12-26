import { Page } from '../App';

interface HeaderProps {
  setPage: (page: Page) => void;
  currentPage?: Page;
}

export default function Header({ setPage, currentPage = 'home' }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[rgba(15,23,42,0.92)] backdrop-blur-sm h-20">
      <div className="max-w-[1920px] mx-auto px-10 h-full flex items-center justify-between">
        <button
          onClick={() => setPage('home')}
          className="font-['Playfair_Display',serif] text-2xl text-white hover:text-[#D4B88C] transition-colors"
        >
          LUNA Bistro
        </button>

        <nav className="flex items-center gap-8">
          <button
            onClick={() => setPage('menu')}
            className={`font-['Inter',sans-serif] font-medium text-[15px] transition-colors ${
              currentPage === 'menu' ? 'text-[#D4B88C]' : 'text-white hover:text-[#D4B88C]'
            }`}
          >
            Меню
          </button>
          <button
            onClick={() => setPage('delivery')}
            className={`font-['Inter',sans-serif] font-medium text-[15px] transition-colors ${
              currentPage === 'delivery' ? 'text-[#D4B88C]' : 'text-white hover:text-[#D4B88C]'
            }`}
          >
            Доставка
          </button>
          <button
            onClick={() => setPage('about')}
            className={`font-['Inter',sans-serif] font-medium text-[15px] transition-colors ${
              currentPage === 'about' ? 'text-[#D4B88C]' : 'text-white hover:text-[#D4B88C]'
            }`}
          >
            О нас
          </button>
          <button
            onClick={() => setPage('contacts')}
            className={`font-['Inter',sans-serif] font-medium text-[15px] transition-colors ${
              currentPage === 'contacts' ? 'text-[#D4B88C]' : 'text-white hover:text-[#D4B88C]'
            }`}
          >
            Контакты
          </button>
          <button
            onClick={() => setPage('booking')}
            className="bg-[#D4B88C] text-[#0F172A] px-4 py-2 rounded-md font-['Inter',sans-serif] font-medium text-[15px] hover:bg-[#c4a87c] transition-colors"
          >
            Бронирование
          </button>
        </nav>
      </div>
    </header>
  );
}
