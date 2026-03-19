import React, { useState } from 'react';

const CATEGORY_FALLBACKS = {
    'BURGERS': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400',
    'CHICKEN': 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=400',
    'BUCKETS': 'https://images.unsplash.com/photo-1623653387945-2fd25214f8fc?q=80&w=400',
    'DESSERTS': 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=400',
    'EXTRAS': 'https://images.unsplash.com/photo-1630384066242-eb747f520b26?q=80&w=400',
    'VEGE': 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=400',
    'DEFAULT': 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=400'
};

const getSmartFallback = (product) => {
    const title = product.title.toLowerCase();
    if (title.includes('nuggets')) return 'https://images.unsplash.com/photo-1569058242253-92a9c71f98c2?q=80&w=400';
    if (title.includes('soup')) return 'https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=400';
    if (title.includes('bucket')) return 'https://images.unsplash.com/photo-1623653387945-2fd25214f8fc?q=80&w=400';
    if (title.includes('wings')) return 'https://images.unsplash.com/photo-1567622646631-0738338e6462?q=80&w=400';
    if (title.includes('fries')) return 'https://images.unsplash.com/photo-1630384066242-eb747f520b26?q=80&w=400';
    if (title.includes('drink') || title.includes('cola') || title.includes('pepsi')) return 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=400';
    if (title.includes('juice')) return 'https://images.unsplash.com/photo-1613478223719-2ab30262b124?q=80&w=400';
    if (title.includes('water')) return 'https://images.unsplash.com/photo-1559839914-17aae19cea9e?q=80&w=400';
    if (title.includes('onion rings')) return 'https://images.unsplash.com/photo-1639024471283-03518883511d?q=80&w=400';
    if (title.includes('salad') || title.includes('coleslaw')) return 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=400';
    if (title.includes('potato')) return 'https://images.unsplash.com/photo-1534939561126-855b8675ebb7?q=80&w=400';
    return CATEGORY_FALLBACKS[product.category] || CATEGORY_FALLBACKS['DEFAULT'];
};

const ProductCard = ({ product, quantity, onUpdate }) => {
    const [imageLoaded, setImageLoaded] = useState(false);
    const [imageError, setImageError] = useState(false);
    return (
        <div
            className="group relative bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col p-5 active:scale-[0.98]"
        >
            {product.isBestseller && (
                <div className="absolute top-0 left-0 bg-yellow-400 text-[10px] font-black px-3 py-1.5 z-10 rounded-br-lg shadow-sm">
                    BESTSELLER
                </div>
            )}

            <div className="flex-1 flex items-center justify-center p-4 min-h-[180px] bg-gray-50/50 rounded-2xl mb-2 relative overflow-hidden group">
                {/* Skeleton Loader */}
                {!imageLoaded && !imageError && (
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 border-2 border-kfc-red/20 border-t-kfc-red rounded-full animate-spin"></div>
                    </div>
                )}

                <img
                    src={product.image || CATEGORY_FALLBACKS[product.category] || CATEGORY_FALLBACKS['DEFAULT']}
                    alt={product.title}
                    onLoad={() => setImageLoaded(true)}
                    className={`max-w-full max-h-[160px] object-contain group-hover:scale-110 transition-all duration-700 relative z-10 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                    loading="lazy"
                    onError={(e) => {
                        setImageError(true);
                        e.target.onerror = null;
                        // Use smart fallback based on keywords or category
                        const fallback = getSmartFallback(product);
                        if (e.target.src !== fallback) {
                            e.target.src = fallback;
                        }
                        setImageLoaded(true);
                    }}
                />

                {/* Shadow/Glow effect */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-gray-100/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>

            <div className="mt-4 flex flex-col gap-2">
                <h3 className="font-bold text-gray-800 leading-tight text-lg h-12 line-clamp-2">
                    {product.title}
                </h3>

                <div className="flex flex-col gap-4 mt-auto">
                    <div className="flex justify-between items-center">
                        <span className="font-black text-kfc-red text-2xl">
                            {product.price.toFixed(2)}
                        </span>

                        {quantity > 0 && (
                            <div className="flex items-center gap-2 bg-gray-50 p-1 rounded-xl border border-gray-100">
                                <button
                                    onClick={(e) => { e.stopPropagation(); onUpdate(product.id, -1); }}
                                    className="w-8 h-8 bg-white text-kfc-red border border-gray-200 rounded-lg flex items-center justify-center shadow-sm hover:bg-gray-100 active:scale-90 transition-all font-bold"
                                >
                                    −
                                </button>
                                <span className="w-6 text-center font-black text-sm text-gray-800">
                                    {quantity}
                                </span>
                                <button
                                    onClick={(e) => { e.stopPropagation(); onUpdate(product.id, 1); }}
                                    className="w-8 h-8 bg-white text-kfc-red border border-gray-200 rounded-lg flex items-center justify-center shadow-sm hover:bg-gray-100 active:scale-90 transition-all font-bold"
                                >
                                    +
                                </button>
                            </div>
                        )}
                    </div>

                    <button
                        onClick={(e) => { e.stopPropagation(); onUpdate(product.id, 1); }}
                        className="w-full bg-kfc-red text-white py-3 rounded-xl font-black text-lg shadow-lg shadow-red-100 hover:bg-red-700 active:scale-95 transition-all uppercase tracking-tight"
                    >
                        ЗАКАЗАТЬ
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
