import React from 'react';

const Sidebar = ({ categories, activeCategory, onSelect }) => {
    return (
        <div className="w-[200px] h-full border-r border-gray-100 flex flex-col bg-white shrink-0">
            {/* Logo Area */}
            <div className="p-8 flex justify-center border-b border-gray-50 mb-4">
                <div className="border-4 border-kfc-red px-3 py-1 flex flex-col items-center leading-none">
                    <span className="text-kfc-red font-black text-3xl tracking-tighter">KFS</span>
                </div>
            </div>

            {/* Categories Scrollable Area */}
            <div className="flex-1 overflow-y-auto kiosk-scroll">
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        onClick={() => onSelect(cat.id)}
                        className={`group relative w-full px-4 py-8 flex flex-col items-center justify-center transition-all duration-200 outline-none ${activeCategory === cat.id ? 'bg-gray-50' : 'hover:bg-gray-50'
                            }`}
                    >
                        <span className="text-4xl mb-3 transform transition-transform group-hover:scale-110 duration-300">
                            {cat.icon}
                        </span>
                        <span className={`text-[12px] font-bold text-center leading-tight uppercase transition-colors ${activeCategory === cat.id ? 'text-kfc-red' : 'text-gray-400 group-hover:text-gray-600'
                            }`}>
                            {cat.name}
                        </span>
                        {activeCategory === cat.id && (
                            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-kfc-red" />
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default Sidebar;
