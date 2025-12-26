import { useState } from 'react';
import { Page } from '../App';
import Header from './Header';
import Footer from './Footer';
import { toast } from 'sonner@2.0.3';

interface BookingPageProps {
  setPage: (page: Page) => void;
}

export default function BookingPage({ setPage }: BookingPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    guests: 2
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.phone) {
      toast.error('Пожалуйста, укажите номер телефона');
      return;
    }

    if (!formData.date) {
      toast.error('Пожалуйста, выберите дату');
      return;
    }

    if (!formData.time) {
      toast.error('Пожалуйста, выберите время');
      return;
    }

    toast.success('Бронирование успешно отправлено!');
    console.log('Booking data:', formData);
  };

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen">
      <Header setPage={setPage} currentPage="booking" />

      <div className="pt-32 pb-24 px-10">
        <div className="max-w-[600px] mx-auto">
          <h1 className="font-['Playfair_Display',serif] text-6xl text-[#0F172A] text-center mb-12">
            Бронирование столика
          </h1>

          <div className="bg-white rounded-2xl p-10 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block font-['Inter',sans-serif] text-sm font-medium text-gray-700 mb-2">
                  Ваше имя
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="Ваше имя"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg font-['Inter',sans-serif] focus:outline-none focus:ring-2 focus:ring-[#D4B88C]"
                />
              </div>

              <div>
                <label className="block font-['Inter',sans-serif] text-sm font-medium text-gray-700 mb-2">
                  Телефон *
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  placeholder="Телефон (обязательно)"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg font-['Inter',sans-serif] focus:outline-none focus:ring-2 focus:ring-[#D4B88C]"
                />
              </div>

              <div>
                <label className="block font-['Inter',sans-serif] text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="Email (по желанию)"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg font-['Inter',sans-serif] focus:outline-none focus:ring-2 focus:ring-[#D4B88C]"
                />
              </div>

              <div>
                <label className="block font-['Inter',sans-serif] text-sm font-medium text-gray-700 mb-2">
                  Дата *
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleChange('date', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg font-['Inter',sans-serif] focus:outline-none focus:ring-2 focus:ring-[#D4B88C]"
                  style={{ colorScheme: 'light' }}
                />
              </div>

              <div>
                <label className="block font-['Inter',sans-serif] text-sm font-medium text-gray-700 mb-2">
                  Время *
                </label>
                <input
                  type="time"
                  value={formData.time}
                  onChange={(e) => handleChange('time', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg font-['Inter',sans-serif] focus:outline-none focus:ring-2 focus:ring-[#D4B88C]"
                  style={{ colorScheme: 'light' }}
                />
              </div>

              <div>
                <label className="block font-['Inter',sans-serif] text-sm font-medium text-gray-700 mb-2">
                  Количество гостей
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={formData.guests}
                  onChange={(e) => handleChange('guests', parseInt(e.target.value) || 1)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg font-['Inter',sans-serif] focus:outline-none focus:ring-2 focus:ring-[#D4B88C]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#D4B88C] text-[#0F172A] py-4 rounded-lg font-['Inter',sans-serif] font-semibold text-lg hover:bg-[#c4a87c] transition-all hover:scale-105"
              >
                Забронировать
              </button>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
