export const CATEGORIES = [
    { id: 'BURGERS', name: 'BURGERS & WRAPS', icon: '🍔' },
    { id: 'CHICKEN', name: 'JUST CHICKEN', icon: '🍗' },
    { id: 'BUCKETS', name: 'BUCKETS', icon: '🍗' },
    { id: 'DESSERTS', name: 'DESSERTS', icon: '🍦' },
    { id: 'VEGE', name: 'VEGE', icon: '🥗' },
];

export const PRODUCTS = [
    // BURGERS (10)
    { id: 1, title: 'Zinger Burger', price: 33.95, category: 'BURGERS', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400', isBestseller: true },
    { id: 2, title: 'Twister Wrap', price: 21.95, category: 'BURGERS', image: 'https://images.unsplash.com/photo-1626700051175-6518a4993f57?q=80&w=400' },
    { id: 3, title: 'Tower Burger', price: 36.50, category: 'BURGERS', image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=400' },
    { id: 4, title: 'Classic Burger', price: 29.00, category: 'BURGERS', image: 'https://images.unsplash.com/photo-1512152272829-e3139592d56f?q=80&w=400' },
    { id: 5, title: 'Cheeseburger', price: 18.50, category: 'BURGERS', image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=400' },
    { id: 6, title: 'Spicy Wrap', price: 22.00, category: 'BURGERS', image: 'https://images.unsplash.com/photo-1623156346149-d5bc8b298163?q=80&w=400' },
    { id: 7, title: 'BBQ Burger', price: 34.95, category: 'BURGERS', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=400' },
    { id: 8, title: 'Double Zinger', price: 44.95, category: 'BURGERS', image: 'https://images.unsplash.com/photo-1534790561517-40e299345214?q=80&w=400' },
    { id: 9, title: 'Bacon Wrap', price: 25.00, category: 'BURGERS', image: 'https://images.unsplash.com/photo-1603064752734-4c48922cf05d?q=80&w=400' },
    { id: 10, title: 'Chicken Club', price: 31.50, category: 'BURGERS', image: 'https://images.unsplash.com/photo-1521305916504-4a1121188589?q=80&w=400' },

    // CHICKEN (10)
    { id: 101, title: '5 Hot Wings', price: 15.95, category: 'CHICKEN', image: 'https://images.unsplash.com/photo-1567622646631-0738338e6462?q=80&w=400' },
    { id: 102, title: '3 Strips', price: 12.50, category: 'CHICKEN', image: 'https://images.unsplash.com/photo-1626645738196-c2a7c8d08f58?q=80&w=400' },
    { id: 103, title: 'Bites (Large)', price: 18.25, category: 'CHICKEN', image: 'https://images.unsplash.com/photo-1623653387945-2fd25214f8fc?q=80&w=400' },
    { id: 104, title: '8 Hot Wings', price: 22.95, category: 'CHICKEN', image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?q=80&w=400' },
    { id: 105, title: '5 Strips', price: 19.50, category: 'CHICKEN', image: 'https://images.unsplash.com/photo-1562967914-6c3983273e91?q=80&w=400' },
    { id: 106, title: 'Drumstick (1pc)', price: 7.95, category: 'CHICKEN', image: 'https://images.unsplash.com/photo-1598515214211-12467fd82cf7?q=80&w=400' },
    { id: 107, title: 'Popcorn Chicken', price: 14.00, category: 'CHICKEN', image: 'https://images.unsplash.com/photo-1623156346149-d5bc8b298163?q=80&w=400' },
    { id: 108, title: '12 Hot Wings', price: 31.00, category: 'CHICKEN', image: 'https://images.unsplash.com/photo-1567622646631-0738338e6462?q=80&w=400' },
    { id: 109, title: 'Boneless Box', price: 26.50, category: 'CHICKEN', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=400' },
    { id: 110, title: 'Kentucky Grill', price: 21.00, category: 'CHICKEN', image: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?q=80&w=400' },

    // BUCKETS (10)
    { id: 201, title: 'Classic Bucket', price: 45.00, category: 'BUCKETS', image: 'https://images.unsplash.com/photo-1626645738196-c2a7c8d08f58?q=80&w=400' },
    { id: 202, title: 'Family Feast', price: 65.00, category: 'BUCKETS', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=400' },
    { id: 203, title: 'Wings Bucket (20pcs)', price: 55.00, category: 'BUCKETS', image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?q=80&w=400' },
    { id: 204, title: 'Duet Bucket', price: 42.00, category: 'BUCKETS', image: 'https://images.unsplash.com/photo-1524310550165-276cbba95f76?q=80&w=400' },
    { id: 205, title: 'Mega Bucket', price: 89.00, category: 'BUCKETS', image: 'https://images.unsplash.com/photo-1626645738196-c2a7c8d08f58?q=80&w=400' },
    { id: 206, title: 'Strips Bucket (15pcs)', price: 48.00, category: 'BUCKETS', image: 'https://images.unsplash.com/photo-1562967914-6c3983273e91?q=80&w=400' },
    { id: 207, title: 'Variety Bucket', price: 52.00, category: 'BUCKETS', image: 'https://images.unsplash.com/photo-1623653387945-2fd25214f8fc?q=80&w=400' },
    { id: 208, title: 'Friendship Bucket', price: 38.00, category: 'BUCKETS', image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?q=80&w=400' },
    { id: 209, title: 'Hot & Spicy Bucket', price: 47.00, category: 'BUCKETS', image: 'https://images.unsplash.com/photo-1567622646631-0738338e6462?q=80&w=400' },
    { id: 210, title: 'Solo Bucket', price: 29.00, category: 'BUCKETS', image: 'https://images.unsplash.com/photo-1606755962773-9efb901cf3ca?q=80&w=400' },

    // DESSERTS (10)
    { id: 301, title: 'Ice Cream Cone', price: 4.50, category: 'DESSERTS', image: 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?q=80&w=400' },
    { id: 302, title: 'Chocolate Muffin', price: 8.95, category: 'DESSERTS', image: 'https://images.unsplash.com/photo-1582298538104-fe2e74c27f59?q=80&w=400' },
    { id: 303, title: 'Cookies (3pcs)', price: 12.00, category: 'DESSERTS', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=400' },
    { id: 304, title: 'Donut Classic', price: 6.50, category: 'DESSERTS', image: 'https://images.unsplash.com/photo-1527324688151-0e627063f2b1?q=80&w=400' },
    { id: 305, title: 'Sundae Caramel', price: 14.00, category: 'DESSERTS', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=400' },
    { id: 306, title: 'Sundae Choco', price: 14.00, category: 'DESSERTS', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=400' },
    { id: 307, title: 'Apple Pie', price: 9.50, category: 'DESSERTS', image: 'https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?q=80&w=400' },
    { id: 308, title: 'Cheesecake', price: 16.00, category: 'DESSERTS', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=400' },
    { id: 309, title: 'Brownie', price: 11.00, category: 'DESSERTS', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=400' },
    { id: 310, title: 'Vanilla Milkshake', price: 15.50, category: 'DESSERTS', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=400' },

    // VEGE (10)
    { id: 501, title: 'Veggie Burger', price: 19.95, category: 'VEGE', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=400' },
    { id: 502, title: 'Veggie Wrap', price: 17.50, category: 'VEGE', image: 'https://images.unsplash.com/photo-1544681280-d25a782adc9b?q=80&w=400' },
    { id: 503, title: 'Halloumi Burger', price: 24.50, category: 'VEGE', image: 'https://images.unsplash.com/photo-1512152272829-e3139592d56f?q=80&w=400' },
    { id: 504, title: 'Quinoa Bowl', price: 28.00, category: 'VEGE', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=400' },
    { id: 505, title: 'Veggie Bites', price: 15.00, category: 'VEGE', image: 'https://images.unsplash.com/photo-1623653387945-2fd25214f8fc?q=80&w=400' },
    { id: 506, title: 'Garden Fresh Wrap', price: 19.00, category: 'VEGE', image: 'https://images.unsplash.com/photo-1544681280-d25a782adc9b?q=80&w=400' },
    { id: 507, title: 'Veggie Salad', price: 16.50, category: 'VEGE', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=400' },
    { id: 508, title: 'Cheese Quesadilla', price: 14.50, category: 'VEGE', image: 'https://images.unsplash.com/photo-1599974597221-8b1c49a3bb61?q=80&w=400' },
    { id: 509, title: 'Tofu Wrap', price: 18.00, category: 'VEGE', image: 'https://images.unsplash.com/photo-1623156346149-d5bc8b298163?q=80&w=400' },
    { id: 1010, title: 'Mushroom Burger', price: 21.50, category: 'VEGE', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=400' },
];
