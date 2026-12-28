import { Link, Navigate, NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, MessageSquare, LogOut, Layers, Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function AdminLayout() {
  const { user, logout, loading } = useAuth();
  if (loading) return <p className="p-10">Loading...</p>;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== 'admin') return <Navigate to="/account" replace />;
  const nav = [
    ['Overview','/admin',LayoutDashboard],
    ['Products','/admin/products',Package],
    ['Add Product','/admin/products/add',Plus],
    ['Categories','/admin/categories',Layers],
    ['Orders','/admin/orders',ShoppingCart],
    ['Enquiries','/admin/enquiries',MessageSquare],
  ];
  return <div className="admin-shell flex min-h-screen items-start">
    <aside className="admin-sidebar sticky top-0 hidden h-screen w-64 shrink-0 self-start overflow-y-auto p-5 lg:block">
      <Link to="/" className="mb-2 block" aria-label="Shubhvika home">
        <span className="block overflow-hidden rounded-lg bg-white px-2">
          <img
            src="/logo.png"
            alt="Shubhvika"
            className="h-[66px] w-full object-contain"
          />
        </span>
        <span className="mt-2 block text-xs font-bold tracking-[.25em] text-green-200">
          ADMIN PANEL
        </span>
      </Link>
      <nav className="mt-12 grid gap-2">{nav.map(([label,path,Icon])=><NavLink key={path} to={path} end={path==='/admin'} className={({isActive})=>`admin-link ${isActive?'active':''}`}><Icon size={18}/>{label}</NavLink>)}</nav>
      <button type="button" onClick={logout} className="admin-link mt-10 w-full"><LogOut size={18}/>Logout</button>
    </aside>
    <div className="min-w-0 flex-1">
      <header className="sticky top-0 z-30 flex h-[70px] items-center justify-between border-b bg-white px-6"><b>Management dashboard</b><span className="text-sm text-gray-500">{user.name}</span></header>
      <nav className="sticky top-[70px] z-20 flex gap-2 overflow-x-auto border-b bg-white p-3 lg:hidden">{nav.map(([label,path])=><NavLink key={path} to={path} end={path==='/admin'} className={({isActive})=>`whitespace-nowrap rounded-lg px-3 py-2 text-sm ${isActive?'bg-green-700 text-white':'bg-gray-100'}`}>{label}</NavLink>)}</nav>
      <div className="min-w-0 overflow-x-clip p-5 md:p-8"><Outlet/></div>
    </div>
  </div>;
}
