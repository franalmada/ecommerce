import ProductCard from '../ProductCard';

export default function ProductList({ products }) {
  // Filtra productos que no tengan imagen
  const validProducts = products.filter(product => product && product.image);
  
  return (
    <div className="product-list">
      {validProducts.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}