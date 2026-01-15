
import React, { useState } from 'react';

interface CheckoutProps {
  total: number;
  onSuccess: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ total, onSuccess }) => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSuccess();
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        <div className="md:flex">
          <div className="md:w-1/2 p-8 md:p-12">
            <h2 className="text-2xl font-bold text-slate-800 mb-8">ข้อมูลการจัดส่ง</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">ชื่อ</label>
                  <input type="text" required className="w-full bg-slate-50 border-none rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-400" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">นามสกุล</label>
                  <input type="text" required className="w-full bg-slate-50 border-none rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-400" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">ที่อยู่สำหรับการจัดส่ง</label>
                <textarea required rows={3} className="w-full bg-slate-50 border-none rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-400"></textarea>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">เบอร์โทรศัพท์</label>
                <input type="tel" required className="w-full bg-slate-50 border-none rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-400" />
              </div>
              <div className="pt-4">
                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-emerald-100 transition-all flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <i className="fas fa-circle-notch animate-spin"></i>
                  ) : (
                    <>
                      <i className="fas fa-check-circle"></i>
                      <span>ยืนยันการสั่งซื้อ ฿{total.toLocaleString()}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
          <div className="md:w-1/2 bg-slate-900 p-8 md:p-12 text-white">
            <h2 className="text-2xl font-bold mb-8">วิธีการชำระเงิน</h2>
            <div className="space-y-4">
              <label className="flex items-center p-4 border border-white/10 rounded-2xl bg-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                <input type="radio" name="payment" defaultChecked className="text-blue-500 w-5 h-5" />
                <span className="ml-4 font-medium flex items-center">
                  <i className="fas fa-credit-card mr-3"></i> บัตรเครดิต / เดบิต
                </span>
              </label>
              <label className="flex items-center p-4 border border-white/10 rounded-2xl bg-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                <input type="radio" name="payment" className="text-blue-500 w-5 h-5" />
                <span className="ml-4 font-medium flex items-center">
                  <i className="fas fa-qrcode mr-3"></i> Thai QR Payment
                </span>
              </label>
              <label className="flex items-center p-4 border border-white/10 rounded-2xl bg-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                <input type="radio" name="payment" className="text-blue-500 w-5 h-5" />
                <span className="ml-4 font-medium flex items-center">
                  <i className="fas fa-wallet mr-3"></i> TrueMoney Wallet
                </span>
              </label>
            </div>
            <div className="mt-12 bg-white/5 rounded-2xl p-6 border border-white/10">
              <p className="text-white/60 text-sm mb-2">ยอดที่ต้องชำระทั้งหมด</p>
              <p className="text-3xl font-extrabold">฿{total.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
