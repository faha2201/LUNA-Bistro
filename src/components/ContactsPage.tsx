import { Page } from "../App";
import Header from "./Header";
import Footer from "./Footer";
import { MapPin, Phone, Clock, Instagram } from "lucide-react";

interface ContactsPageProps {
  setPage: (page: Page) => void;
}

export default function ContactsPage({
  setPage,
}: ContactsPageProps) {
  return (
    <div className="min-h-screen">
      <Header setPage={setPage} currentPage="contacts" />

      <div className="pt-32 pb-24 px-10">
        <div className="max-w-[1200px] mx-auto">
          <h1 className="font-['Playfair_Display',serif] text-6xl text-[#0F172A] text-center mb-16">
            Контакты
          </h1>

          <div className="grid grid-cols-2 gap-12 mb-16">
            {/* Contact Cards */}
            <div className="space-y-6">
              <ContactCard
                icon={<MapPin className="w-6 h-6" />}
                title="Адрес"
                content="г. Алматы, пр. Абая 150/230"
                action={
                  <button className="mt-4 bg-[#D4B88C] text-[#0F172A] px-6 py-3 rounded-lg font-['Inter',sans-serif] font-medium hover:bg-[#c4a87c] transition-colors">
                    Построить маршрут
                  </button>
                }
              />

              <ContactCard
                icon={<Phone className="w-6 h-6" />}
                title="Телефон"
                content="+7 (777) 777-77-77"
                action={
                  <button className="mt-4 bg-[#D4B88C] text-[#0F172A] px-6 py-3 rounded-lg font-['Inter',sans-serif] font-medium hover:bg-[#c4a87c] transition-colors">
                    Позвонить
                  </button>
                }
              />

              <ContactCard
                icon={<Clock className="w-6 h-6" />}
                title="Часы работы"
                content={
                  <div className="space-y-1">
                    <p>Понедельник - Воскресенье</p>
                    <p>8:00 - 23:00</p>
                  </div>
                }
              />

              <ContactCard
                icon={<Instagram className="w-6 h-6" />}
                title="Instagram"
                content="@lunabistro_almaty"
                action={
                  <button className="mt-4 bg-[#D4B88C] text-[#0F172A] px-6 py-3 rounded-lg font-['Inter',sans-serif] font-medium hover:bg-[#c4a87c] transition-colors">
                    Подписаться
                  </button>
                }
              />
            </div>

            {/* Map */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg">
              <div className="aspect-square bg-gray-200 relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2906.7344534738434!2d76.92837931550256!3d43.23809107913739!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38836e7d16c5cbab%3A0x3d44668873f0cbc2!2sAbay%20Ave%20150%2F230%2C%20Almaty%2C%20Kazakhstan!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="LUNA Bistro Location"
                  className="absolute inset-0"
                />
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-[#0F172A] rounded-2xl p-12 text-center text-white">
            <h2 className="font-['Playfair_Display',serif] text-4xl mb-4">
              Готовы посетить нас?
            </h2>
            <p className="font-['Inter',sans-serif] text-lg text-gray-300 mb-8">
              Забронируйте столик или закажите доставку прямо
              сейчас
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setPage("booking")}
                className="bg-[#D4B88C] text-[#0F172A] px-8 py-4 rounded-lg font-['Inter',sans-serif] font-semibold hover:bg-[#c4a87c] transition-all hover:scale-105"
              >
                Забронировать столик
              </button>
              <button
                onClick={() => setPage("delivery")}
                className="bg-white text-[#0F172A] px-8 py-4 rounded-lg font-['Inter',sans-serif] font-semibold hover:bg-gray-100 transition-all hover:scale-105"
              >
                Заказать доставку
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

function ContactCard({
  icon,
  title,
  content,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  content: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-lg">
      <div className="flex items-start gap-4">
        <div className="text-[#D4B88C] mt-1">{icon}</div>
        <div className="flex-1">
          <h3 className="font-['Playfair_Display',serif] text-xl text-[#0F172A] mb-2">
            {title}
          </h3>
          <div className="font-['Inter',sans-serif] text-gray-600">
            {content}
          </div>
          {action}
        </div>
      </div>
    </div>
  );
}