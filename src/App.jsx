import React, { useState, useMemo, useEffect } from 'react';
import AppLayout from './components/AppLayout';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import CartBar from './components/CartBar';
import SuccessModal from './components/SuccessModal';
import { CATEGORIES, PRODUCTS } from './data/mockData';
import { supabase } from './lib/supabaseClient';

function App() {
  const [activeCategory, setActiveCategory] = useState('BURGERS');
  const [products, setProducts] = useState(PRODUCTS); // Default to local data
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [quantities, setQuantities] = useState({});
  const [isBasketOpen, setIsBasketOpen] = useState(false);
  const [orderNumber, setOrderNumber] = useState(null);
  const [estimatedTime, setEstimatedTime] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('products')
          .select('*')

        if (error) {
          // Check for missing table error
          if (error.code === 'PGRST116' || error.message.includes('schema cache')) {
            console.warn('Supabase table missing, falling back to local data.');
            setIsDemoMode(true);
            setProducts(PRODUCTS);
          } else {
            throw error;
          }
        } else if (data && data.length > 0) {
          setProducts(data);
          setIsDemoMode(false);
        } else {
          // Table exists but is empty
          setIsDemoMode(true);
          setProducts(PRODUCTS);
        }
      } catch (err) {
        console.error('Error fetching products:', err.message);
        setError(err.message);
        // Fallback on any error to keep it working
        setIsDemoMode(true);
        setProducts(PRODUCTS);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const currentProducts = products.length > 0 ? products : PRODUCTS;

  const filteredProducts = useMemo(() => {
    return currentProducts.filter(p => p.category === activeCategory);
  }, [currentProducts, activeCategory]);

  const cartItems = useMemo(() => {
    return products.filter(p => quantities[p.id] > 0).map(p => ({
      ...p,
      quantity: quantities[p.id]
    }));
  }, [products, quantities]);

  const total = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cartItems]);

  const totalCount = useMemo(() => {
    return Object.values(quantities).reduce((sum, count) => sum + count, 0);
  }, [quantities]);

  const updateQuantity = (productId, delta) => {
    setQuantities(prev => {
      const current = prev[productId] || 0;
      const next = Math.max(0, current + delta);
      return { ...prev, [productId]: next };
    });
  };

  const handlePlaceOrder = async () => {
    if (totalCount === 0) return;

    // 1. Generate random numbers
    const randomOrder = Math.floor(Math.random() * 899) + 101;
    const randomTime = Math.floor(Math.random() * (35 - 10 + 1)) + 10;

    setOrderNumber(randomOrder);
    setEstimatedTime(randomTime);

    // 2. Start processing effect
    setIsProcessing(true);
    setIsBasketOpen(false);

    // 3. Save to Supabase
    try {
      // Create a clean summary of the order for the product_name column
      const orderSummary = cartItems.map(item => `${item.title} (x${item.quantity})`).join(', ');

      const { error } = await supabase
        .from('orders')
        .insert([
          {
            product_name: orderSummary,
            price: total, // Total price of the order
            quantity: totalCount, // Total quantity of items
            estimated_time: randomTime
          }
        ]);

      if (error) {
        console.error('Supabase error:', error.message);
      } else {
        console.log('Order successfully saved to Supabase');
      }
    } catch (e) {
      console.error('Failed to send data to Supabase:', e);
    }

    // 4. Wait 3.5 seconds then show success modal
    setTimeout(() => {
      setIsProcessing(false);
      setShowSuccess(true);
      // Reset cart
      setQuantities({});
    }, 3500);
  };

  const activeCategoryName = CATEGORIES.find(c => c.id === activeCategory)?.name || 'MENU';

  return (
    <AppLayout>
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          categories={CATEGORIES}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />

        <div className="flex-1 flex flex-col bg-white">
          <Header />

          <main className="flex-1 overflow-hidden flex flex-col px-10">
            <div className="flex justify-between items-end mb-8">
              <h1 className="text-5xl font-black text-gray-800 uppercase tracking-tighter">
                {activeCategoryName}
              </h1>
              {isDemoMode && (
                <div className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-lg text-xs font-bold border border-yellow-200 animate-pulse">
                  DEMO MODE (LOCAL DATA)
                </div>
              )}
            </div>

            {loading ? (
              <div className="flex-1 flex items-center justify-center">
                <div className="w-16 h-16 border-4 border-kfc-red border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto kiosk-scroll pr-2 pb-10">
                <div className="grid grid-cols-3 gap-8">
                  {filteredProducts.map(product => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      quantity={quantities[product.id] || 0}
                      onUpdate={updateQuantity}
                    />
                  ))}
                </div>
                {filteredProducts.length === 0 && (
                  <div className="flex flex-col items-center justify-center h-64 text-gray-300">
                    <span className="text-6xl mb-4">🍽️</span>
                    <p className="text-xl font-bold uppercase tracking-widest">No products in this category</p>
                  </div>
                )}
              </div>
            )}
          </main>

          <CartBar
            total={total}
            itemCount={totalCount}
            onPlaceOrder={handlePlaceOrder}
            onToggleBasket={() => setIsBasketOpen(!isBasketOpen)}
          />
        </div>
      </div>

      {isProcessing && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md animate-in fade-in duration-500">
          <div className="text-center">
            <div className="w-32 h-32 border-8 border-white/20 border-t-kfc-red rounded-full animate-spin mx-auto mb-10"></div>
            <h2 className="text-white text-3xl font-black uppercase tracking-widest mb-4">Processing Order...</h2>
            <div className="bg-white/10 px-8 py-4 rounded-3xl inline-block border border-white/20">
              <span className="text-gray-400 text-sm block uppercase font-bold mb-1">Your Order Number</span>
              <span className="text-6xl text-white font-black tabular-nums">#{orderNumber}</span>
            </div>
          </div>
        </div>
      )}

      {showSuccess && (
        <SuccessModal
          orderNumber={orderNumber}
          estimatedTime={estimatedTime}
          onClose={() => setShowSuccess(false)}
        />
      )}

      {isBasketOpen && (
        <div className="absolute inset-x-0 bottom-[120px] top-0 bg-black/40 z-10 flex flex-col justify-end transition-all">
          <div className="bg-white rounded-t-3xl p-8 max-h-[60%] overflow-y-auto kiosk-scroll text-black">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-black">YOUR BASKET</h2>
              <button onClick={() => setIsBasketOpen(false)} className="text-gray-400 font-bold">CLOSE</button>
            </div>
            {cartItems.length === 0 ? (
              <p className="text-gray-400 py-10 text-center text-black">Your basket is empty</p>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between items-center border-b border-gray-50 pb-4">
                    <div className="flex gap-4 items-center">
                      <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">🍔</div>
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-800">{item.title}</span>
                        <span className="text-xs text-gray-400">Qty: {item.quantity}</span>
                      </div>
                    </div>
                    <span className="font-bold text-kfc-red">{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </AppLayout>
  );
}

export default App;
