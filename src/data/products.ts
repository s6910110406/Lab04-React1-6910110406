import type { Product } from '../types/product';

export const products: Product[] = [
    { id: 1, name: 'ULTRA 7 270K', category: 'CPU', price: 9870.00, stock: 15, isAvailable: true },
    { id: 2, name: 'RTX 5090', category: 'GPU', price: 369000.00, stock: 5, isAvailable: true },
    { id: 3, name: 'RTX 4060', category: 'GPU', price: 17901.00, stock: 1, isAvailable: true },
    { id: 4, name: 'CORSAIR VENGEANCE RGB PRO 32GB', category: 'RAM', price: 27990.00, stock: 20, isAvailable: true },
    { id: 5, name: 'ATHLON 3000G', category: 'CPU', price: 1290.00, stock: 20, isAvailable: true },
    { id: 6, name: 'DDR3(1333) 4GB BLACKBERRY', category: 'RAM', price: 395.00, stock: 30, isAvailable: true },
    { id: 7, name: 'DDR4(3200) 16GB PNY XLR8 ', category: 'RAM', price: 3810.00, stock: 12, isAvailable: true },
    { id: 8, name: 'RYZEN 5 9600X', category: 'CPU', price: 8690.00, stock: 10, isAvailable: true }
];