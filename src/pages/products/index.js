import { useState, useMemo } from 'react';
import Header from '../../components/layout/Header';
import ProductList from '../../components/products/ProductList';
import FilterSidebar from '../../components/filters/FilterSidebar';
import SearchBar from '../../components/filters/SearchBar';
import { products, categories } from '../../utils/productsData';

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000000 }); // Actualizado a 1.000.000
  const [selectedTags, setSelectedTags] = useState([]);
  const [sortBy, setSortBy] = useState('name');

  // Filtrar productos
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Filtro por categoría
      const categoryMatch = selectedCategory === 'todos' || product.category === selectedCategory;
      
      // Filtro por búsqueda
      const searchMatch = 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      // Filtro por precio
      const priceMatch = product.price >= priceRange.min && product.price <= priceRange.max;
      
      // Filtro por tags
      const tagsMatch = selectedTags.length === 0 || 
        selectedTags.some(tag => product.tags.includes(tag));
      
      return categoryMatch && searchMatch && priceMatch && tagsMatch;
    });
  }, [selectedCategory, searchQuery, priceRange, selectedTags]);

  // Ordenar productos
  const sortedProducts = useMemo(() => {
    return [...filteredProducts].sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      } else if (sortBy === 'price-low') {
        return a.price - b.price;
      } else if (sortBy === 'price-high') {
        return b.price - a.price;
      }
      return 0;
    });
  }, [filteredProducts, sortBy]);

  // Handlers para filtros
  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handlePriceChange = (min, max) => {
    setPriceRange({ min, max });
  };

  const handleTagToggle = (tag) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag) 
        : [...prev, tag]
    );
  };

  const handleClearFilters = () => {
    setSelectedCategory('todos');
    setSearchQuery('');
    setPriceRange({ min: 0, max: 1000 });
    setSelectedTags([]);
    setSortBy('name');
  };

  return (
    <div>
      <Header />
      <main className="products-page">
        <div className="products-header">
          <h1>Nuestros Productos</h1>
          <SearchBar onSearch={handleSearch} />
        </div>
        
        <div className="products-layout">
          <aside className="sidebar">
            <FilterSidebar
  selectedCategory={selectedCategory}
  onCategoryChange={setSelectedCategory}
  priceRange={priceRange}
  onPriceChange={handlePriceChange}
  selectedTags={selectedTags}
  onTagToggle={handleTagToggle}
  onClearFilters={handleClearFilters}
  categories={categories} // Añade esta línea
/>
          </aside>
          
          <div className="products-content">
            <div className="products-toolbar">
              <div className="sorting">
                <label htmlFor="sort">Ordenar por: </label>
                <select 
                  id="sort"
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="name">Nombre</option>
                  <option value="price-low">Precio: Menor a Mayor</option>
                  <option value="price-high">Precio: Mayor a Menor</option>
                </select>
              </div>
              
              <p className="products-count">
                Mostrando {sortedProducts.length} de {products.length} productos
              </p>
            </div>
            
            <ProductList products={sortedProducts} />
          </div>
        </div>
      </main>
    </div>
  );
}