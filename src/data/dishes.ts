import { DishItem } from '../App';

export const dishes: DishItem[] = [
  // Breakfasts
  {
    id: 'breakfast-1',
    name: 'Английский завтрак',
    description: 'Яичница, бекон, сосиски, тосты, фасоль и грибы',
    price: 2500,
    image: 'https://images.unsplash.com/photo-1643356866184-b753f7c8da08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwYnJlYWtmYXN0JTIwcGxhdGV8ZW58MXx8fHwxNzY2NjkyMDA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'breakfast'
  },
  {
    id: 'breakfast-2',
    name: 'Омлет с лососем',
    description: 'Нежный омлет с копченым лососем и зеленью',
    price: 2800,
    image: 'https://images.unsplash.com/photo-1763633923820-29c3dfa50946?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwc2FsbW9uJTIwZGlzaHxlbnwxfHx8fDE3NjY3MjU2MDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'breakfast'
  },
  {
    id: 'breakfast-3',
    name: 'Панкейки',
    description: 'Классические панкейки с ягодами и кленовым сиропом',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1643356866184-b753f7c8da08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwYnJlYWtmYXN0JTIwcGxhdGV8ZW58MXx8fHwxNzY2NjkyMDA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'breakfast'
  },

  // Main dishes
  {
    id: 'main-1',
    name: 'Стейк рибай',
    description: 'Сочный говяжий стейк с овощами гриль и картофелем',
    price: 8500,
    image: 'https://images.unsplash.com/photo-1705755402973-009b7877a0f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwc3RlYWslMjBkaW5uZXJ8ZW58MXx8fHwxNzY2NjUwMjYwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'main'
  },
  {
    id: 'main-2',
    name: 'Лосось на гриле',
    description: 'Филе лосося с лимонным соусом и свежими овощами',
    price: 6500,
    image: 'https://images.unsplash.com/photo-1763633923820-29c3dfa50946?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwc2FsbW9uJTIwZGlzaHxlbnwxfHx8fDE3NjY3MjU2MDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'main'
  },
  {
    id: 'main-3',
    name: 'Паста карбонара',
    description: 'Классическая итальянская паста с беконом и пармезаном',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1682377651820-0234f2abec85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwcGFzdGF8ZW58MXx8fHwxNzY2NzI1NjA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'main'
  },
  {
    id: 'main-4',
    name: 'Цезарь с курицей',
    description: 'Свежий салат с курицей гриль, соусом цезарь и сухариками',
    price: 2800,
    image: 'https://images.unsplash.com/photo-1579523609295-1ef35e6bd1c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwc2FsYWQlMjBwbGF0ZXxlbnwxfHx8fDE3NjY3MjU2MDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'main'
  },
  {
    id: 'main-5',
    name: 'Крем-суп из тыквы',
    description: 'Нежный крем-суп с тыквенными семечками',
    price: 2200,
    image: 'https://images.unsplash.com/photo-1700628110601-074c7991fc6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwc291cCUyMGJvd2x8ZW58MXx8fHwxNzY2NzI1NjA5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'main'
  },

  // Desserts
  {
    id: 'dessert-1',
    name: 'Тирамису',
    description: 'Классический итальянский десерт с кофе и маскарпоне',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1714385905983-6f8e06fffae1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aXJhbWlzdSUyMGRlc3NlcnR8ZW58MXx8fHwxNzY2Njg4NzMyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'dessert'
  },
  {
    id: 'dessert-2',
    name: 'Чизкейк Нью-Йорк',
    description: 'Нежный чизкейк с ягодным соусом',
    price: 1600,
    image: 'https://images.unsplash.com/photo-1679312218307-acd274358fa0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwZGVzc2VydCUyMGNha2V8ZW58MXx8fHwxNzY2NzI1NjA4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'dessert'
  },
  {
    id: 'dessert-3',
    name: 'Шоколадный фондан',
    description: 'Горячий шоколадный десерт с жидкой серединкой',
    price: 2000,
    image: 'https://images.unsplash.com/photo-1679312218307-acd274358fa0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwZGVzc2VydCUyMGNha2V8ZW58MXx8fHwxNzY2NzI1NjA4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'dessert'
  },

  // Drinks
  {
    id: 'drink-1',
    name: 'Эспрессо',
    description: 'Крепкий итальянский кофе',
    price: 800,
    image: 'https://images.unsplash.com/photo-1641913221341-717c981643b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBjb2NrdGFpbCUyMGRyaW5rfGVufDF8fHx8MTc2NjcyNTYwOXww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'drink'
  },
  {
    id: 'drink-2',
    name: 'Капучино',
    description: 'Классический кофе с молочной пенкой',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1641913221341-717c981643b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBjb2NrdGFpbCUyMGRyaW5rfGVufDF8fHx8MTc2NjcyNTYwOXww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'drink'
  },
  {
    id: 'drink-3',
    name: 'Свежевыжатый сок',
    description: 'Апельсиновый, яблочный или морковный',
    price: 1500,
    image: 'https://images.unsplash.com/photo-1641913221341-717c981643b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBjb2NrdGFpbCUyMGRyaW5rfGVufDF8fHx8MTc2NjcyNTYwOXww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'drink'
  }
];
