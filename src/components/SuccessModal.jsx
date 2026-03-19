import React, { useEffect } from 'react';

const SuccessModal = ({ orderNumber, estimatedTime, onClose }) => {
    // Auto-close after 10 seconds or manual close
    useEffect(() => {
        const timer = setTimeout(onClose, 10000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white rounded-[40px] shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-500 delay-150">
                <div className="bg-kfc-red p-12 text-center relative overflow-hidden">
                    {/* Decorative elements */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 animate-pulse"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/5 rounded-full -ml-12 -mb-12"></div>

                    <div className="relative z-10">
                        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                            <span className="text-5xl">✅</span>
                        </div>
                        <h2 className="text-white text-4xl font-black uppercase tracking-tighter italic">
                            Заказ принят!
                        </h2>
                    </div>
                </div>

                <div className="p-12 text-center">
                    <p className="text-gray-400 text-sm uppercase font-black tracking-widest mb-2">Ваш номер заказа</p>
                    <div className="text-8xl font-black text-gray-900 mb-8 tabular-nums">
                        #{orderNumber}
                    </div>

                    <div className="bg-gray-50 rounded-3xl p-8 mb-10 border border-gray-100">
                        <p className="text-gray-400 text-xs font-bold uppercase mb-3 tracking-widest">Примерное время готовки</p>
                        <div className="flex items-center justify-center gap-4">
                            <span className="text-5xl">⏱</span>
                            <span className="text-6xl font-black text-gray-900">{estimatedTime} МИН</span>
                        </div>
                    </div>

                    <p className="text-gray-600 font-bold mb-10 text-xl px-4">
                        Пожалуйста, ожидайте готовности вашего заказа на табло. Приятного аппетита!
                    </p>

                    <button
                        onClick={onClose}
                        className="w-full bg-gray-900 text-white py-6 rounded-2xl font-black text-2xl hover:bg-black active:scale-[0.98] transition-all uppercase tracking-tighter"
                    >
                        Завершить
                    </button>

                    <p className="mt-6 text-gray-400 text-sm font-bold animate-pulse">
                        Окно закроется автоматически через 10 сек
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SuccessModal;
