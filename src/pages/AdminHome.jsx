import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Package, ShoppingCart, MessageSquare, IndianRupee } from 'lucide-react';
import api from '../services/api';

export default function AdminHome() {
    const [data, setData] = useState({
        products: 0,
        orders: 0,
        enquiries: 0,
        revenue: 0,
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;

        const loadDashboard = async () => {
            setLoading(true);
            setError('');

            try {
                const [productsResponse, ordersResponse, enquiriesResponse] = await Promise.all([
                    api.get('/products?limit=1'),
                    api.get('/orders'),
                    api.get('/enquiries'),
                ]);

                if (!active) return;

                const orders = ordersResponse.data?.items || [];
                const enquiries = enquiriesResponse.data?.items || [];

                setData({
                    products: Number(productsResponse.data?.total ?? productsResponse.data?.items?.length ?? 0),
                    orders: Number(ordersResponse.data?.total ?? orders.length),
                    enquiries: Number(enquiriesResponse.data?.total ?? enquiries.length),
                    revenue: orders.reduce((sum, order) => sum + Number(order.total || 0), 0),
                });
            } catch (err) {
                if (active) setError(err.response?.data?.message || 'Unable to load dashboard data.');
            } finally {
                if (active) setLoading(false);
            }
        };

        loadDashboard();
        return () => { active = false; };
    }, []);

    const stats = [
        { title: 'Total Products', value: data.products, icon: Package },
        { title: 'Total Orders', value: data.orders, icon: ShoppingCart },
        { title: 'Customer Enquiries', value: data.enquiries, icon: MessageSquare },
        { title: 'Order Value', value: `₹${data.revenue.toLocaleString('en-IN')}`, icon: IndianRupee },
    ];

    return (
        <main className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-wider text-green-700">Shubhvika</p>
                    <h1 className="mt-2 text-3xl font-extrabold">Dashboard Overview</h1>
                    <p className="muted mt-2">A quick view of your store activity.</p>
                </div>

                <Link to="/admin/products" className="btn btn-primary">
                    <Plus size={17} /> Add product
                </Link>
            </div>

            {error && (
                <div role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    {error}
                </div>
            )}

            <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map(({ title, value, icon: Icon }) => (
                    <article key={title} className="card min-w-0 p-6">
                        <div className="flex items-center justify-between gap-3">
                            <p className="text-sm muted">{title}</p>
                            <span className="grid h-10 w-10 place-items-center rounded-xl bg-green-50 text-green-700">
                                <Icon size={20} />
                            </span>
                        </div>
                        <p className="mt-4 text-3xl font-extrabold">
                            {loading ? '—' : value}
                        </p>
                    </article>
                ))}
            </section>

            <section className="card mt-8 p-6">
                <h2 className="text-lg font-bold">Getting started</h2>
                <p className="muted mt-2 text-sm leading-6">
                    Add products to publish your catalogue, then manage incoming orders and customer enquiries from this dashboard.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                    <Link to="/admin/products" className="btn btn-primary">
                        <Plus size={16} /> Add product
                    </Link>
                    <Link to="/admin/orders" className="btn btn-outline">View orders</Link>
                    <Link to="/admin/enquiries" className="btn btn-outline">View enquiries</Link>
                </div>
            </section>
        </main>
    );
}
