import { LayoutDashboard, ShoppingBag, Package, Users } from "lucide-react";

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-[#7c3f00] text-white hidden md:flex flex-col p-6 gap-8">
      <h2 className="text-xl font-bold">EliteCraft Admin</h2>

      <nav className="flex flex-col gap-5 text-sm">
        <a href="/admin" className="flex items-center gap-3 hover:text-orange-300">
          <LayoutDashboard size={18} /> Dashboard
        </a>

        <a href="/admin/orders" className="flex items-center gap-3 hover:text-orange-300">
          <ShoppingBag size={18} /> Orders
        </a>

        <a href="/admin/products" className="flex items-center gap-3 hover:text-orange-300">
          <Package size={18} /> Products
        </a>

        <a href="/admin/customers" className="flex items-center gap-3 hover:text-orange-300">
          <Users size={18} /> Customers
        </a>
      </nav>
    </aside>
  );
};

export default Sidebar;
