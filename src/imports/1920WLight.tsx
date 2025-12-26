import { useState } from 'react';
import svgPaths from "./svg-joo4r7v5y4";
import { toast } from "sonner@2.0.3";

export default function Component1920WLight() {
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

  return (
    <div className="relative size-full min-h-screen" data-name="1920w light" style={{ backgroundImage: "linear-gradient(90deg, rgb(250, 247, 242) 0%, rgb(250, 247, 242) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <Header />
      <Section formData={formData} setFormData={setFormData} onSubmit={handleSubmit} />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <div className="absolute backdrop-blur-sm backdrop-filter bg-[rgba(15,23,42,0.92)] h-[80px] left-0 right-0 top-0 z-10" data-name="Header">
      <div className="max-w-[1920px] mx-auto relative h-full">
        <div className="absolute flex flex-col font-['Playfair_Display:Regular',sans-serif] font-normal h-[32px] justify-center leading-[0] left-[40px] text-[24px] text-white top-[40px] translate-y-[-50%] w-[134.584px]">
          <p className="leading-[normal]">LUNA Bistro</p>
        </div>
        <Nav />
      </div>
    </div>
  );
}

function Nav() {
  return (
    <div className="absolute h-[35px] left-[975.03px] top-1/2 translate-y-[-50%] w-[463.97px]" data-name="Nav">
      <div className="absolute flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[19px] justify-center leading-[0] left-0 not-italic text-[15px] text-white top-[17.5px] translate-y-[-50%] w-[44.605px]">
        <p className="leading-[normal]">Меню</p>
      </div>
      <div className="absolute h-[19px] left-[68.27px] top-[8px] w-[71.61px]" data-name="Link → Доставка">
        <div className="absolute flex flex-col font-['Inter:Medium',sans-serif] font-medium inset-0 justify-center leading-[0] not-italic text-[15px] text-white">
          <p className="leading-[normal]">Доставка</p>
        </div>
      </div>
      <div className="absolute flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[19px] justify-center leading-[0] left-[163.56px] not-italic text-[15px] text-white top-[17.5px] translate-y-[-50%] w-[41.997px]">
        <p className="leading-[normal]">О нас</p>
      </div>
      <div className="absolute flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[19px] justify-center leading-[0] left-[229.24px] not-italic text-[0px] text-white top-[17.5px] translate-y-[-50%] w-[71.006px]">
        <p className="leading-[normal] text-[15px]">Контакты</p>
      </div>
      <Link />
    </div>
  );
}

function Link() {
  return (
    <div className="absolute bg-[#d4b88c] h-[35px] left-[323.72px] rounded-[6px] top-1/2 translate-y-[-50%] w-[140.25px]" data-name="Link">
      <div className="absolute flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[19px] justify-center leading-[0] left-[16px] not-italic text-[#0f172a] text-[0px] top-[17.5px] translate-y-[-50%] w-[108.618px]">
        <p className="leading-[normal] text-[15px]">Бронирование</p>
      </div>
      <div className="absolute bg-[#d4b88c] bottom-[-6px] h-[2px] left-0 right-0" data-name="Horizontal Divider" />
    </div>
  );
}

interface SectionProps {
  formData: {
    name: string;
    phone: string;
    email: string;
    date: string;
    time: string;
    guests: number;
  };
  setFormData: React.Dispatch<React.SetStateAction<any>>;
  onSubmit: (e: React.FormEvent) => void;
}

function Section({ formData, setFormData, onSubmit }: SectionProps) {
  return (
    <div className="absolute h-[688.8px] left-[700px] right-[700px] top-[80px]" data-name="Section">
      <div className="absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[39px] justify-center leading-[0] left-[40px] not-italic text-[#0f172a] text-[32px] top-[139.5px] translate-y-[-50%] w-[372.815px]">
        <p className="leading-[normal]">Бронирование столика</p>
      </div>
      <Form formData={formData} setFormData={setFormData} onSubmit={onSubmit} />
    </div>
  );
}

function Form({ formData, setFormData, onSubmit }: SectionProps) {
  const handleChange = (field: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={onSubmit} className="absolute h-[437.8px] left-[40px] right-[40px] top-[191px]" data-name="Form">
      <Input 
        value={formData.name} 
        onChange={(e) => handleChange('name', e.target.value)}
        placeholder="Ваше имя"
      />
      <Input1 
        value={formData.phone} 
        onChange={(e) => handleChange('phone', e.target.value)}
        placeholder="Телефон (обязательно)"
      />
      <Input2 
        value={formData.email} 
        onChange={(e) => handleChange('email', e.target.value)}
        placeholder="Email (по желанию)"
      />
      <Input3 
        value={formData.date} 
        onChange={(e) => handleChange('date', e.target.value)}
      />
      <Input4 
        value={formData.time} 
        onChange={(e) => handleChange('time', e.target.value)}
      />
      <Input5 
        value={formData.guests} 
        onChange={(e) => handleChange('guests', parseInt(e.target.value) || 1)}
      />
      <Button />
    </form>
  );
}

interface InputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
}

function Input({ value, onChange, placeholder }: InputProps) {
  return (
    <div className="absolute bg-white border border-[#ccc] border-solid h-[48px] left-0 overflow-clip right-0 rounded-[8px] top-0" data-name="Input">
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="absolute inset-0 px-[14px] py-[14px] font-['Arial:Narrow',sans-serif] text-[16px] text-black placeholder:text-[#757575] bg-transparent border-none outline-none"
      />
    </div>
  );
}

function Input1({ value, onChange, placeholder }: InputProps) {
  return (
    <div className="absolute bg-white border border-[#ccc] border-solid h-[48px] left-0 overflow-clip right-0 rounded-[8px] top-[64px]" data-name="Input">
      <input
        type="tel"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="absolute inset-0 px-[14px] py-[14px] font-['Arial:Narrow',sans-serif] text-[16px] text-black placeholder:text-[#757575] bg-transparent border-none outline-none"
        required
      />
    </div>
  );
}

function Input2({ value, onChange, placeholder }: InputProps) {
  return (
    <div className="absolute bg-white border border-[#ccc] border-solid h-[48px] left-0 overflow-clip right-0 rounded-[8px] top-[128px]" data-name="Input">
      <input
        type="email"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="absolute inset-0 px-[14px] py-[14px] font-['Arial:Narrow',sans-serif] text-[16px] text-black placeholder:text-[#757575] bg-transparent border-none outline-none"
      />
    </div>
  );
}

interface DateInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function Input3({ value, onChange }: DateInputProps) {
  return (
    <div className="absolute bg-white border border-[#ccc] border-solid h-[51px] left-0 overflow-clip right-0 rounded-[8px] top-[192px]" data-name="Input">
      <input
        type="date"
        value={value}
        onChange={onChange}
        className="absolute inset-0 px-[14px] py-[14px] font-['Inter:Regular',sans-serif] text-[16px] text-black bg-transparent border-none outline-none"
        style={{
          colorScheme: 'light'
        }}
      />
      <ButtonMenu />
    </div>
  );
}

function ButtonMenu() {
  return (
    <div className="absolute left-[404px] size-[20px] top-1/2 translate-y-[-50%] pointer-events-none" data-name="Button menu">
      <ImageFill />
    </div>
  );
}

function ImageFill() {
  return (
    <div className="absolute left-0 overflow-clip size-[20px] top-0" data-name="image fill">
      <Image />
    </div>
  );
}

function Image() {
  return (
    <div className="absolute h-[15px] left-[2px] top-[2px] w-[16px]" data-name="image">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 15">
        <g id="image">
          <path d={svgPaths.p9b88a00} fill="var(--fill-0, black)" id="Vector" />
          <g id="Vector_2"></g>
        </g>
      </svg>
    </div>
  );
}

function Input4({ value, onChange }: DateInputProps) {
  return (
    <div className="absolute bg-white border border-[#ccc] border-solid h-[52.8px] left-0 overflow-clip right-0 rounded-[8px] top-[259px]" data-name="Input">
      <input
        type="time"
        value={value}
        onChange={onChange}
        className="absolute inset-0 px-[14px] py-[14px] font-['Inter:Regular',sans-serif] text-[16px] text-black bg-transparent border-none outline-none"
        style={{
          colorScheme: 'light'
        }}
      />
      <ButtonMenu1 />
    </div>
  );
}

function ButtonMenu1() {
  return (
    <div className="absolute left-[401.2px] size-[22.8px] top-1/2 translate-y-[-50%] pointer-events-none" data-name="Button menu">
      <ImageFill1 />
    </div>
  );
}

function ImageFill1() {
  return (
    <div className="absolute left-0 overflow-clip size-[22.8px] top-0" data-name="image fill">
      <Image1 />
    </div>
  );
}

function Image1() {
  return (
    <div className="absolute left-[3px] size-[16.8px] top-[3px]" data-name="image">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.8 16.8">
        <g clipPath="url(#clip0_1_86)" id="image">
          <path d={svgPaths.p30443e00} fill="var(--fill-0, black)" id="Vector" />
          <g id="Vector_2"></g>
          <path d={svgPaths.p2111eff0} fill="var(--fill-0, black)" id="Vector_3" />
        </g>
        <defs>
          <clipPath id="clip0_1_86">
            <rect fill="white" height="16.8" width="16.8" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

interface GuestsInputProps {
  value: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function Input5({ value, onChange }: GuestsInputProps) {
  return (
    <div className="absolute bg-white border border-[#ccc] border-solid h-[48px] left-0 overflow-clip right-0 rounded-[8px] top-[327.8px]" data-name="Input">
      <input
        type="number"
        min="1"
        max="20"
        value={value}
        onChange={onChange}
        className="absolute inset-0 px-[14px] py-[14px] font-['Arial:Narrow',sans-serif] text-[16px] text-black bg-transparent border-none outline-none"
      />
    </div>
  );
}

function Button() {
  return (
    <button type="submit" className="absolute bg-[#d4b88c] h-[46px] left-0 rounded-[6px] top-[391.8px] w-[440px] hover:bg-[#c4a87c] transition-colors cursor-pointer" data-name="Button">
      <div className="absolute flex flex-col font-['Arial:Narrow',sans-serif] h-[17px] justify-center leading-[0] left-[calc(50%+0.19px)] not-italic text-[#0f172a] text-[16px] text-center top-[calc(50%-0.5px)] translate-x-[-50%] translate-y-[-50%] w-[114.006px]">
        <p className="leading-[normal]">Забронировать</p>
      </div>
    </button>
  );
}

function Footer() {
  return (
    <div className="absolute bg-[#0f172a] h-[68px] left-0 right-0 top-[748.8px]" data-name="Footer">
      <div className="absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] left-[calc(50%+0.26px)] not-italic text-[16px] text-center text-white top-[34px] translate-x-[-50%] translate-y-[-50%] w-[429.054px]">
        <p className="leading-[normal]">© LUNA Bistro, Алматы — Телефон: +7 (777) 777-77-77</p>
      </div>
    </div>
  );
}
