import React from 'react';

const CartBar = ({ total, itemCount, onPlaceOrder, onToggleBasket }) => {
    return (
        <div className="h-[120px] border-t border-gray-100 px-8 flex items-center justify-between bg-white z-20">
            <button
                onClick={onToggleBasket}
                className="flex items-center gap-4 text-gray-800 font-bold text-xl active:opacity-70"
            >
                <div className="relative">
                    <span className="text-3xl">🍗</span>
                    {itemCount > 0 && (
                        <div className="absolute -top-2 -right-2 bg-kfc-red text-white text-[12px] w-6 h-6 rounded-full flex items-center justify-center font-bold">
                            {itemCount}
                        </div>
                    )}
                </div>
                SHOW BASKET <span className="text-sm">^</span>
            </button>

            <div className="flex items-center gap-10">
                <div className="text-right flex flex-col items-end">
                    <div className="text-gray-400 text-sm uppercase font-black tracking-widest">Total</div>
                    <div className="flex items-baseline gap-1 text-kfc-red">
                        <span className="text-4xl font-black tabular-nums transition-all">
                            {total.toFixed(2)}
                        </span>
                    </div>
                </div>
                <button
                    onClick={onPlaceOrder}
                    className="bg-kfc-green text-white px-16 py-6 rounded-2xl font-black text-2xl shadow-xl shadow-green-100 hover:bg-green-700 active:scale-95 transition-all uppercase tracking-tighter"
                >
                    Place Order
                </button>
            </div>
        </div>
    );
};

export default CartBar;
