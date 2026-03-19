import React from 'react';

const AppLayout = ({ children }) => {
    return (
        <div className="relative w-[1080px] h-[1920px] bg-kfc-red overflow-hidden flex items-center justify-center font-inter">
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <img
                    src="https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                    alt="bg"
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Red vertical lines like in ref */}
            <div className="absolute top-0 right-10 flex gap-2 h-20 opacity-90">
                <div className="w-4 h-full bg-white"></div>
                <div className="w-4 h-full bg-white"></div>
                <div className="w-4 h-full bg-white"></div>
            </div>

            {/* Main Kiosk Card */}
            <div className="relative w-[1000px] h-[1840px] bg-white rounded-kiosk shadow-2xl overflow-hidden flex flex-col">
                {children}
            </div>
        </div>
    );
};

export default AppLayout;
