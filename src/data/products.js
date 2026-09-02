window.KEY_PRODUCTS = [
  { id: 1, name: 'Transit Shell Jacket', category: 'outerwear', price: 149, color: 'Olive / Graphite', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=80', badge: 'NEW', description: 'Chaqueta ligera de nylon reciclado con volumen utilitario.' },
  { id: 2, name: 'Form Knit Polo', category: 'tops', price: 89, color: 'Oat / Black', image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=700&q=80', description: 'Polo de punto suave para capas limpias.' },
  { id: 3, name: 'Daily Pleat Trouser', category: 'bottoms', price: 115, color: 'Charcoal', image: 'https://images.unsplash.com/photo-1506629905607-d9c297d3b6ce?auto=format&fit=crop&w=700&q=80', badge: 'BESTSELLER', description: 'Pantalon de pinzas con corte amplio y comodo.' },
  { id: 4, name: 'Folded Carry Tote', category: 'objects', price: 55, color: 'Lime / Black', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80', description: 'Tote plegable para moverte con lo esencial.' },
  { id: 5, name: 'Motion Overshirt', category: 'outerwear', price: 125, color: 'Stone', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=80', description: 'Sobrecamisa de entretiempo con bolsillos amplios.' },
  { id: 6, name: 'Archive Logo Tee', category: 'tops', price: 49, color: 'Faded White', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80', description: 'Camiseta de algodon organico de gramaje medio.' },
  { id: 7, name: 'Utility Denim 02', category: 'bottoms', price: 109, color: 'Raw Indigo', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=80', description: 'Denim de corte recto en algodon resistente.' },
  { id: 8, name: 'Signal Cap', category: 'objects', price: 38, color: 'Black / Lime', image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=700&q=80', badge: 'LOW STOCK', description: 'Gorra de seis paneles con detalle reflectante.' }
];
const savedProducts = JSON.parse(localStorage.getItem('key-products') || '[]');
if (savedProducts.length) window.KEY_PRODUCTS = savedProducts;
