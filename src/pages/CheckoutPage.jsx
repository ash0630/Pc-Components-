import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { formatINR } from '../utils/currency';
import { FaCheckCircle, FaCreditCard, FaMoneyBillWave, FaMobileAlt, FaBuilding, FaTag } from 'react-icons/fa';

export default function CheckoutPage({ build, onClear }) {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);

  const buildEntries = Object.entries(build).filter(([_, item]) => item !== null);
  
  if (buildEntries.length === 0 && !isOrderPlaced) {
    return (
      <div className="w-full px-4 sm:px-8 py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">Your cart is empty</h2>
        <p className="text-gray-400 mb-8">Add some components to your build before checking out.</p>
        <button onClick={() => navigate('/store')} className="btn-primary">Go to Store</button>
      </div>
    );
  }

  // Pricing calculations
  const subtotal = buildEntries.reduce((sum, [_, item]) => sum + item.price, 0);
  const gst = subtotal * 0.18;
  let totalBeforeDiscount = subtotal + gst;
  
  let discount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.type === 'percentage') {
      discount = totalBeforeDiscount * (appliedCoupon.value / 100);
    } else if (appliedCoupon.type === 'flat') {
      discount = appliedCoupon.value;
    }
  }
  
  const finalTotal = Math.max(0, totalBeforeDiscount - discount);

  const availableCoupons = [
    { code: 'NEXUS10', desc: '10% off entire order', type: 'percentage', value: 10 },
    { code: 'GAMER500', desc: 'Flat ₹500 off', type: 'flat', value: 500 },
  ];

  const handleApplyCoupon = (code) => {
    const found = availableCoupons.find(c => c.code === code.toUpperCase());
    if (found) {
      setAppliedCoupon(found);
      setCouponInput('');
    } else {
      alert('Invalid coupon code');
    }
  };

  const handlePlaceOrder = () => {
    setIsOrderPlaced(true);
    // After 3 seconds, clear cart and go home
    setTimeout(() => {
      onClear();
      navigate('/');
    }, 3000);
  };

  if (isOrderPlaced) {
    return (
      <div className="w-full px-4 sm:px-8 py-32 flex flex-col items-center justify-center">
        <FaCheckCircle className="text-green-500 text-7xl mb-6 animate-bounce" />
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Order Confirmed!</h1>
        <p className="text-xl text-gray-400 mb-8 max-w-lg text-center">
          Thank you for choosing Nexus Rigs. Your ultimate machine is being prepared and will be shipped soon.
        </p>
        <div className="glass-card p-6 border-green-500/30 text-center">
          <p className="text-sm text-gray-400 mb-1">Order Total</p>
          <p className="text-3xl font-bold text-white">{formatINR(finalTotal)}</p>
          <p className="text-xs text-gray-500 mt-2">Paid via {paymentMethod.toUpperCase()}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-12">
      <h1 className="text-4xl font-extrabold tracking-tight mb-8">
        Secure <span className="neon-text">Checkout</span>
      </h1>

      <div className="flex flex-col lg:flex-row gap-12">
        
        {/* Left Column - Order Summary & Coupons */}
        <div className="w-full lg:w-7/12 space-y-8">
          
          <div className="glass-card p-6">
            <h2 className="text-2xl font-bold mb-6 font-outfit border-b border-gaming-border pb-4">Order Summary</h2>
            <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
              {buildEntries.map(([category, item]) => (
                <div key={category} className="flex gap-4 p-3 bg-black/20 rounded-lg border border-white/5">
                  <div className="w-16 h-16 bg-white/5 rounded p-2 flex items-center justify-center shrink-0">
                    <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain mix-blend-screen" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-bold text-gaming-purple uppercase">{category}</div>
                    <h4 className="font-bold text-sm text-white">{item.name}</h4>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-bold text-white">{formatINR(item.price)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6 border-t-2 border-gaming-neon">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><FaTag /> Apply Coupon</h3>
            
            <div className="flex gap-3 mb-6">
              <input 
                type="text" 
                placeholder="Enter coupon code" 
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                className="flex-1 bg-black/50 border border-gaming-border rounded-lg px-4 focus:outline-none focus:border-gaming-neon text-white uppercase"
              />
              <button 
                onClick={() => handleApplyCoupon(couponInput)}
                className="px-6 py-2 bg-gaming-dark border border-gaming-neon text-gaming-neon rounded-lg font-bold hover:bg-gaming-neon hover:text-black transition-colors"
              >
                Apply
              </button>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-gray-400 font-bold mb-2">Available Offers:</p>
              {availableCoupons.map(coupon => (
                <button 
                  key={coupon.code}
                  onClick={() => handleApplyCoupon(coupon.code)}
                  className="block w-full text-left p-3 rounded-lg border border-dashed border-gray-600 hover:border-gaming-neon hover:bg-gaming-neon/5 transition-all group"
                >
                  <span className="font-bold text-gaming-neon group-hover:text-white transition-colors">{coupon.code}</span>
                  <span className="text-gray-400 text-sm ml-2">- {coupon.desc}</span>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column - Payment & Total */}
        <div className="w-full lg:w-5/12">
          <div className="sticky top-24 space-y-8">
            
            <div className="glass-card p-6">
              <h2 className="text-2xl font-bold mb-6 font-outfit border-b border-gaming-border pb-4">Payment Method</h2>
              <div className="space-y-3">
                
                <label className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${paymentMethod === 'upi' ? 'border-gaming-neon bg-gaming-neon/10' : 'border-gaming-border hover:border-gray-500'}`}>
                  <input type="radio" name="payment" value="upi" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} className="hidden" />
                  <div className={`w-5 h-5 rounded-full border-2 mr-4 flex items-center justify-center ${paymentMethod === 'upi' ? 'border-gaming-neon' : 'border-gray-500'}`}>
                    {paymentMethod === 'upi' && <div className="w-2.5 h-2.5 bg-gaming-neon rounded-full"></div>}
                  </div>
                  <FaMobileAlt className="text-xl mr-3 text-gray-400" />
                  <span className="font-medium text-white">UPI (GPay, PhonePe, Paytm)</span>
                </label>

                <label className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-gaming-neon bg-gaming-neon/10' : 'border-gaming-border hover:border-gray-500'}`}>
                  <input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="hidden" />
                  <div className={`w-5 h-5 rounded-full border-2 mr-4 flex items-center justify-center ${paymentMethod === 'card' ? 'border-gaming-neon' : 'border-gray-500'}`}>
                    {paymentMethod === 'card' && <div className="w-2.5 h-2.5 bg-gaming-neon rounded-full"></div>}
                  </div>
                  <FaCreditCard className="text-xl mr-3 text-gray-400" />
                  <span className="font-medium text-white">Credit / Debit Card</span>
                </label>

                <label className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${paymentMethod === 'netbanking' ? 'border-gaming-neon bg-gaming-neon/10' : 'border-gaming-border hover:border-gray-500'}`}>
                  <input type="radio" name="payment" value="netbanking" checked={paymentMethod === 'netbanking'} onChange={() => setPaymentMethod('netbanking')} className="hidden" />
                  <div className={`w-5 h-5 rounded-full border-2 mr-4 flex items-center justify-center ${paymentMethod === 'netbanking' ? 'border-gaming-neon' : 'border-gray-500'}`}>
                    {paymentMethod === 'netbanking' && <div className="w-2.5 h-2.5 bg-gaming-neon rounded-full"></div>}
                  </div>
                  <FaBuilding className="text-xl mr-3 text-gray-400" />
                  <span className="font-medium text-white">Net Banking</span>
                </label>

                <label className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-gaming-neon bg-gaming-neon/10' : 'border-gaming-border hover:border-gray-500'}`}>
                  <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="hidden" />
                  <div className={`w-5 h-5 rounded-full border-2 mr-4 flex items-center justify-center ${paymentMethod === 'cod' ? 'border-gaming-neon' : 'border-gray-500'}`}>
                    {paymentMethod === 'cod' && <div className="w-2.5 h-2.5 bg-gaming-neon rounded-full"></div>}
                  </div>
                  <FaMoneyBillWave className="text-xl mr-3 text-gray-400" />
                  <span className="font-medium text-white">Cash on Delivery</span>
                </label>

              </div>
            </div>

            <div className="glass-card p-6 bg-gradient-to-br from-gaming-dark to-black border-gaming-border">
              <h3 className="text-lg font-bold mb-4 font-outfit">Price Details</h3>
              
              <div className="space-y-3 mb-4 text-sm">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal ({buildEntries.length} items)</span>
                  <span className="font-medium text-white">{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>GST (18%)</span>
                  <span className="font-medium text-white">{formatINR(gst)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Delivery Charges</span>
                  <span className="font-medium text-green-400">FREE</span>
                </div>
                
                {appliedCoupon && (
                  <div className="flex justify-between text-green-400 bg-green-500/10 p-2 rounded border border-green-500/20">
                    <span className="flex items-center gap-1">
                      <FaTag className="text-xs" /> Coupon ({appliedCoupon.code})
                      <button 
                        onClick={() => setAppliedCoupon(null)}
                        className="ml-2 text-xs text-red-400 hover:underline"
                      >
                        Remove
                      </button>
                    </span>
                    <span className="font-bold">- {formatINR(discount)}</span>
                  </div>
                )}
              </div>

              <div className="flex justify-between text-2xl font-bold pt-4 border-t border-white/10 mb-6">
                <span>Total Amount</span>
                <span className="neon-text">{formatINR(finalTotal)}</span>
              </div>

              <button 
                onClick={handlePlaceOrder}
                className="w-full btn-primary py-4 text-lg"
              >
                Place Order
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
