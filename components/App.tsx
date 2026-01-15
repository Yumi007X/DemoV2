
import React, { useState, useMemo } from 'react';
import { View, Product, CartItem } from '../types';
import { PRODUCTS } from '../constants';
import Header from './Header';
import Hero from './Hero';
import ProductCard from './ProductCard';
import Cart from './Cart';
import Checkout from './Checkout';
import ChatBot from './ChatBot';

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [orderComplete, setOrderComplete] = useState(false);

  // Explicitly typing categories as string[] to avoid 'unknown' type inference in the map function
  const categories = useMemo<string[]>(() => ['All', ...Array.from(new Set(PRODUCTS.map(p => p.category)))], []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    // Visual feedback could go here
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeItem = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0) + (cart.length > 0 ? 100 : 0);

  const renderContent = () => {
    if (orderComplete) {
      return (
        <div className="max-w-xl mx-auto py-24 px-4 text-center">
          <div className="bg-emerald-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
            <i className="fas fa-check text-4xl text-emerald-600"></i>
          </div>
          <h1 className="text-4xl font-bold text-slate-800 mb-4">สั่งซื้อสำเร็จ!</h1>
          <p className="text-slate-500 mb-8 text-lg">ขอบคุณที่ไว้วางใจ IT Shop เราจะรีบจัดส่งสินค้าให้คุณโดยเร็วที่สุด</p>
          <button 
            onClick={() => { setOrderComplete(false); setView('home'); setCart([]); }}
            className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold hover:scale-105 transition-all shadow-xl shadow-blue-100"
          >
            กลับสู่หน้าหลัก
          </button>
        </div>
      );
    }

    switch (view) {
      case 'home':
        return (
          <>
            <Hero onStartShopping={() => setView('shop')} />
            <div className="max-w-7xl mx-auto px-4 py-16">
              <div className="flex justify-between items-end mb-10">
                <div>
                  <h2 className="text-3xl font-bold text-slate-900">สินค้าแนะนำ</h2>
                  <p className="text-slate-500">รวมเทคโนโลยีล่าสุดที่เราคัดสรรมาเพื่อคุณ</p>
                </div>
                <button onClick={() => setView('shop')} className="text-blue-600 font-bold hover:underline">ดูทั้งหมด <i className="fas fa-arrow-right ml-1"></i></button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {PRODUCTS.slice(0, 4).map(p => <ProductCard key={p.id} product={p} onAddToCart={addToCart} />)}
              </div>
            </div>
          </>
        );

      case 'shop':
        return (
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 space-y-4 md:space-y-0">
              <div>
                <h1 className="text-3xl font-bold text-slate-900">สินค้าทั้งหมด</h1>
                <p className="text-slate-500">พบกับคลังสินค้าไอทีคุณภาพระดับพรีเมียม</p>
              </div>
              <div className="flex space-x-2 overflow-x-auto pb-2 md:pb-0">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                      activeCategory === cat ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-white text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    {cat === 'All' ? 'ทั้งหมด' : cat}
                  </button>
                ))}
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {filteredProducts.map(p => <ProductCard key={p.id} product={p} onAddToCart={addToCart} />)}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
                <i className="fas fa-search text-5xl text-slate-200 mb-4"></i>
                <h3 className="text-xl font-bold text-slate-400">ไม่พบสินค้าที่คุณค้นหา</h3>
              </div>
            )}
          </div>
        );

      case 'cart':
        return <Cart items={cart} updateQuantity={updateQuantity} removeItem={removeItem} onCheckout={() => setView('checkout')} onShop={() => setView('shop')} />;

      case 'checkout':
        return <Checkout total={cartTotal} onSuccess={() => setOrderComplete(true)} />;

      case 'contact':
        return (
          <div className="max-w-4xl mx-auto px-4 py-16">
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-16 text-center">
              <h1 className="text-4xl font-bold text-slate-900 mb-6">ติดต่อทีมงาน IT Shop</h1>
              <p className="text-slate-500 mb-12 text-lg">หากคุณมีข้อสงสัยหรือต้องการความช่วยเหลือ ทีมงานของเรายินดีให้บริการตลอด 24 ชม.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div className="p-6 rounded-2xl bg-blue-50">
                  <i className="fas fa-phone-alt text-3xl text-blue-600 mb-4"></i>
                  <h3 className="font-bold text-slate-800">เบอร์โทรศัพท์</h3>
                  <p className="text-blue-600">02-123-4567</p>
                </div>
                <div className="p-6 rounded-2xl bg-cyan-50">
                  <i className="fas fa-envelope text-3xl text-cyan-600 mb-4"></i>
                  <h3 className="font-bold text-slate-800">อีเมล</h3>
                  <p className="text-cyan-600">support@itshop.com</p>
                </div>
                <div className="p-6 rounded-2xl bg-purple-50">
                  <i className="fab fa-line text-3xl text-purple-600 mb-4"></i>
                  <h3 className="font-bold text-slate-800">Line Official</h3>
                  <p className="text-purple-600">@itshop_official</p>
                </div>
              </div>

              <form className="max-w-lg mx-auto text-left space-y-4">
                <input type="text" placeholder="ชื่อ-นามสกุล" className="w-full bg-slate-50 border-none rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-400" />
                <input type="email" placeholder="อีเมลของคุณ" className="w-full bg-slate-50 border-none rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-400" />
                <textarea placeholder="ข้อความของคุณ..." rows={4} className="w-full bg-slate-50 border-none rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-400"></textarea>
                <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all">ส่งข้อความ</button>
              </form>
            </div>
          </div>
        );

      default:
        return <div>Not Found</div>;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        currentView={view} 
        setView={setView} 
        cartCount={cartCount} 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      
      <main className="flex-1 pb-20">
        {renderContent()}
      </main>

      <ChatBot cart={cart} />

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center mb-4">
              <i className="fas fa-microchip text-blue-400 text-2xl mr-2"></i>
              <span className="text-2xl font-bold">IT Shop</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              แหล่งรวมอุปกรณ์ไอทีและเทคโนโลยีที่ทันสมัยที่สุดในประเทศไทย พร้อมบริการหลังการขายที่ประทับใจ
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">เมนูแนะนำ</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li className="hover:text-white cursor-pointer" onClick={() => setView('shop')}>สินค้าทั้งหมด</li>
              <li className="hover:text-white cursor-pointer">โปรโมชั่นประจำเดือน</li>
              <li className="hover:text-white cursor-pointer">ข่าวสารไอที</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">ความช่วยเหลือ</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li className="hover:text-white cursor-pointer">การจัดส่งสินค้า</li>
              <li className="hover:text-white cursor-pointer">นโยบายการคืนเงิน</li>
              <li className="hover:text-white cursor-pointer">คำถามที่พบบ่อย</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">ติดตามเรา</h4>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-600 transition-colors"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-sky-500 transition-colors"><i className="fab fa-twitter"></i></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-rose-500 transition-colors"><i className="fab fa-instagram"></i></a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} IT Shop. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;
