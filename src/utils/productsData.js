export const products = [
  {
    id: 1,
    name: "Zapatillas Deportivas",
    price: 300000, // Cambiado de 89.99 a 300000 (300.000 Gs)
    description: "Zapatillas cómodas para running y actividades deportivas.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
    category: "calzado",
    tags: ["deporte", "running", "zapatillas", "comodas"]
  },
  {
    id: 2,
    name: "Auriculares Bluetooth",
    price: 420000, // Cambiado de 59.99 a 420000 (420.000 Gs)
    description: "Auriculares inalámbricos con cancelación de ruido.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
    category: "electrónica",
    tags: ["inalámbricos", "música", "audio", "cancelación de ruido"]
  },
  {
    id: 3,
    name: "Camiseta Básica",
    price: 80000, // Cambiado de 19.99 a 80000 (80.000 Gs)
    description: "Camiseta de algodón 100% de alta calidad.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1160&q=80",
    category: "ropa",
    tags: ["algodón", "básica", "moda", "comfort"]
  },
  {
    id: 4,
    name: "Smartwatch",
    price: 950000, // Cambiado de 129.99 a 950000 (950.000 Gs)
    description: "Reloj inteligente con monitor de actividad y notificaciones.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1099&q=80",
    category: "electrónica",
    tags: ["smartwatch", "tecnología", "deporte", "notificaciones"]
  },
  {
    id: 5,
    name: "Mochila para Laptop",
    price: 180000, // Cambiado de 49.99 a 180000 (180.000 Gs)
    description: "Mochila resistente con compartimento acolchado para laptop.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
    category: "accesorios",
    tags: ["mochila", "laptop", "resistente", "acolchado"]
  },
  {
    id: 6,
    name: "Cafetera Eléctrica",
    price: 560000, // Cambiado de 79.99 a 560000 (560.000 Gs)
    description: "Cafetera programable con termo de acero inoxidable.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
    category: "hogar",
    tags: ["cafetera", "eléctrica", "programable", "acero inoxidable"]
  }
];

export const categories = [
  "todos",
  "calzado",
  "electrónica",
  "ropa",
  "accesorios",
  "hogar"
];

// Extraer todas las tags únicas para filtros
export const allTags = [...new Set(products.flatMap(product => product.tags))];