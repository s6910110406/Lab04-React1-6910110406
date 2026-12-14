function Navbar() {
    const menus = ["หน้าแรก", "สินค้า", "หมวดหมู่", "เกี่ยวกัยเรา"]
    return (
        <nav className="bg-slate-900 text-white">
            <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-xl font-bold">ร้านคอมขยะ</span>
                <ul className="flex gap-4 text-sm">
                    {menus.map((menu) => (
                        <li key={menu}>
                            <a href="#" className="hover:text-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400 rouded px-2">
                                {menu}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}

export default Navbar;