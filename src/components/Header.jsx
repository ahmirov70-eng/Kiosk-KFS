import React from 'react';

const Header = () => {
    return (
        <header className="flex justify-between items-center px-8 py-6">
            <div className="flex items-center gap-4">
                {/* KFC Style Logo Placeholder */}
                <div className="border-4 border-kfc-red px-4 py-2 flex flex-col items-center leading-none">
                    <span className="text-kfc-red font-black text-3xl tracking-tighter">KFS</span>
                </div>
            </div>
            <div className="flex gap-4">
                {/* Localization or other icons could go here */}
            </div>
        </header>
    );
};

export default Header;
