export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  category: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Sillón Minimalista Vento",
    price: 350.00,
    description: "Comodidad y diseño elegante para tu sala de estar.",
    imageUrl: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800",
    category: "Muebles"
  },
  {
    id: "2",
    name: "Lámpara de Pie Nórdica",
    price: 120.00,
    description: "Iluminación cálida con acabados en madera natural.",
    imageUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=800",
    category: "Iluminación"
  },
  {
    id: "3",
    name: "Mesa de Centro Roble",
    price: 180.00,
    description: "Mesa de centro resistente, perfecta para compartir.",
    imageUrl: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&q=80&w=800",
    category: "Muebles"
  },
  {
    id: "4",
    name: "Maceta de Cerámica",
    price: 45.00,
    description: "Ideal para darle vida a tus espacios con plantas de interior.",
    imageUrl: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&q=80&w=800",
    category: "Decoración"
  }
];
