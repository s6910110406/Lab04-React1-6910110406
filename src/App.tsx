import Navbar from "./components/Navbar";
import StatCard from "./components/StatCard";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products"

function App() {
  const totalProducts = products.length;
  const lowStock = products.filter(product => product.stock < 5).length;
  const totalCategories = new Set(products.map(product => product.category)).size;

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <StatCard title="สินค้าทั้งหมด" value={totalProducts} color="blue" />
          <StatCard title="สินค้าคงเหลือน้อย (<= 5 ชิ้น)"value={lowStock} color="amber" />
          <StatCard title="หมวดหมู่สินค้า" value={totalCategories} color="green" />
        </section>

        <h2 className="text-2xl font-semibold mb-4">สินค้าทั้งหมด</h2>
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      </main>
    </div>
  )
}
export default App