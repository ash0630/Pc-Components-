import ProductCard from './ProductCard';
import SkeletonCard from './SkeletonCard';

export default function CategorySection({ title, products, selectedProductId, onAdd, isLoading }) {
  return (
    <div className="mb-16">
      <div className="flex items-center gap-4 mb-6">
        <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
        <div className="flex-1 h-px bg-gradient-to-r from-gaming-neon/50 to-transparent"></div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
          : products.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                isAdded={selectedProductId === product.id}
                onAdd={onAdd}
              />
            ))
        }
      </div>
    </div>
  );
}
