
import React from 'react';
import { CartItem } from '../types';

interface CartProps {
  items: CartItem[];
  updateQuantity: (id: number, delta: number) => void;
  removeItem: (id: number) => void;
  onCheckout: () => void;
  onShop: () => void;
}

const Cart: React.FC<CartProps> = ({ items, updateQuantity, removeItem, onCheckout, onShop }) => {
  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = items.length > 0 ? 100 : 0;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-4 text-center">
        <div className="bg-slate-100 w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-6">
          <i className="fas fa-shopping-basket text-5xl text-slate-400"></i>
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-4">ตะกร้าของคุณว่างเปล่า</h2>
        <p className="text-slate-500 mb-8">ออกไปเลือกหาสินค้าไอทีที่คุณชอบกันเถอะ!</p>
        <button 
          onClick={onShop}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-bold transition-all"
        >
          ไปที่หน้าร้านค้า
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">ตะกร้าสินค้าของคุณ</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map(item => (
            <div key={item.id} className="bg-white p-4 rounded-2xl flex items-center space-x-4 border border-slate-100 shadow-sm">
              <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl" />
              <div className="flex-1">
                <h3 className="font-bold text-slate-800">{item.name}</h3>
                <p className="text-sm text-slate-500">{item.category}</p>
                <p className="text-blue-600 font-bold mt-1">฿{item.price.toLocaleString()}</p>
              </div>
              <div className="flex items-center space-x-3 bg-slate-50 p-2 rounded-lg">
                <button onClick={() => updateQuantity(item.id, -1)} className="text-slate-500 hover:text-blue-600 w-8 h-8"><i className="fas fa-minus"></i></button>
                <span className="font-bold w-4 text-center">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, 1)} className="text-slate-500 hover:text-blue-600 w-8 h-8"><i className="fas fa-plus"></i></button>
              </div>
              <button onClick={() => removeItem(item.id)} className="text-slate-300 hover:text-rose-500 transition-colors p-2">
                <i className="fas fa-trash-alt"></i>
              </button>
            </div>
          ))}
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm h-fit">
          <h2 className="text-xl font-bold text-slate-800 mb-6">สรุปคำสั่งซื้อ</h2>
          <div className="space-y-4 mb-6">
            <div className="flex justify-between text-slate-500">
              <span>ยอดรวมสินค้า</span>
              <span>฿{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>ค่าจัดส่ง</span>
              <span>฿{shipping.toLocaleString()}</span>
            </div>
            <div className="h-px bg-slate-100 my-4"></div>
            <div className="flex justify-between text-xl font-bold text-slate-900">
              <span>ยอดรวมสุทธิ</span>
              <span>฿{total.toLocaleString()}</span>
            </div>
          </div>
          <button 
            onClick={onCheckout}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-100 transition-all hover:scale-[1.02]"
          >
            ไปที่หน้าชำระเงิน
          </button>
          <p className="text-center text-xs text-slate-400 mt-4">
            <i className="fas fa-shield-alt mr-1"></i> ชำระเงินอย่างปลอดภัยด้วย SSL 256-bit
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cart;
