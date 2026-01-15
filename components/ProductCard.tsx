
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100">
      <div className="relative h-56 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {product.isNew && (
          <span className="absolute top-4 left-4 bg-amber-400 text-amber-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            สินค้าใหม่
          </span>
        )}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </div>
      <div className="p-5">
        <span className="text-xs font-semibold text-blue-500 uppercase tracking-widest">{product.category}</span>
        <h3 className="mt-1 text-lg font-bold text-slate-800 line-clamp-1">{product.name}</h3>
        <p className="mt-2 text-sm text-slate-500 line-clamp-2 h-10">{product.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-extrabold text-slate-900">฿{product.price.toLocaleString()}</span>
          <button 
            onClick={() => onAddToCart(product)}
            className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl shadow-lg shadow-blue-200 transition-all hover:scale-105 active:scale-95"
          >
            <i className="fas fa-cart-plus"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
