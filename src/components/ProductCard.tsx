import type {Product} from "../types/product";
interface ProductCardProps {
    product: Product
}
function ProductCard({ product }: ProductCardProps) {
    const inStock = product.stock > 0;
    return (
        <div className="bg-white border rounded-xl p-5 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all transition">
            <p className="text-xs text-slate-500">{product.category}</p>
            <h3 className="text-lg font-semibold mt-1">{product.name}</h3>
            <p className="text-sky-700 font-bold mt-2 ">{product.price.toLocaleString()} บาท</p>
            <div className="text-sm text-slate-500 flex items-center mt-3"> คงเหลือ: {product.stock} ชิ้น</div>
                {inStock ? (
                    <span className="inline-block mt-3 text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">พร้อมขาย</span>
                ) : (
                    <span className="inline-block mt-3 text-xs px-2 py-1 rounded-full bg-red-100 text-red-700">สินค้าหมด</span>
                )}

                <button
                    disabled={!inStock}
                    className={`mt-3 w-full py-2 px-4 rounded-lg text-white font-semibold ${inStock ? 'bg-sky-600 hover:bg-sky-700' : 'bg-gray-400 cursor-not-allowed'}`}
                >
                    เพิ่มลงตะกร้า
                </button>
        </div>
    );
}

export default ProductCard;
