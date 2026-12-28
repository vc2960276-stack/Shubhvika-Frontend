
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import {
    Plus,
    Package,
    ShoppingCart,
    MessageSquare,
    IndianRupee,
    Boxes,
    ArrowRight,
    AlertTriangle,
    User,
    RefreshCw,
    TrendingUp,
    CalendarDays,
} from 'lucide-react';

import {
    ResponsiveContainer,
    AreaChart,
    Area,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
} from 'recharts';

import api from '../services/api';

const getItems = (response) => {
    const data = response?.data;

    if (Array.isArray(data)) return data;

    return data?.items || data?.data || [];
};

const getTotal = (response, items) => {
    const data = response?.data;

    return Number(
        data?.pagination?.totalItems ??
        data?.total ??
        data?.totalItems ??
        items.length
    );
};

const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString('en-IN')}`;

const getStatusColor = (status = '') => {
    const value = String(status).toLowerCase();

    if (
        ['delivered', 'completed', 'paid', 'resolved'].includes(value)
    ) {
        return 'bg-green-100 text-green-700';
    }

    if (
        ['cancelled', 'failed', 'rejected'].includes(value)
    ) {
        return 'bg-red-100 text-red-700';
    }

    if (
        ['shipped', 'processing', 'in transit'].includes(value)
    ) {
        return 'bg-blue-100 text-blue-700';
    }

    return 'bg-yellow-100 text-yellow-700';
};

const createLast7Days = () => {
    return Array.from({ length: 7 }, (_, index) => {
        const date = new Date();

        date.setHours(0, 0, 0, 0);
        date.setDate(date.getDate() - (6 - index));

        return {
            key: [
                date.getFullYear(),
                String(date.getMonth() + 1).padStart(2, '0'),
                String(date.getDate()).padStart(2, '0'),
            ].join('-'),

            date: date.toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'short',
            }),

            orders: 0,
            sales: 0,
        };
    });
};

const buildChartData = (orders) => {
    const days = createLast7Days();

    orders.forEach((order) => {
        if (!order.createdAt) return;

        const orderDate = new Date(order.createdAt);

        if (Number.isNaN(orderDate.getTime())) return;

        const key = [
            orderDate.getFullYear(),
            String(orderDate.getMonth() + 1).padStart(2, '0'),
            String(orderDate.getDate()).padStart(2, '0'),
        ].join('-');

        const day = days.find((item) => item.key === key);

        if (day) {
            day.orders += 1;
            day.sales += Number(
                order.total || order.totalAmount || 0
            );
        }
    });

    return days;
};

function SalesTooltip({ active, payload, label }) {
    if (!active || !payload?.length) return null;

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-3 shadow-lg">
            <p className="mb-2 font-semibold">{label}</p>

            <p className="text-sm text-green-700">
                Sales: {formatCurrency(payload[0]?.value)}
            </p>
        </div>
    );
}

function OrdersTooltip({ active, payload, label }) {
    if (!active || !payload?.length) return null;

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-3 shadow-lg">
            <p className="mb-2 font-semibold">{label}</p>

            <p className="text-sm text-blue-700">
                Orders: {payload[0]?.value}
            </p>
        </div>
    );
}

export default function AdminDashboardPage() {
    const [data, setData] = useState({
        products: 0,
        orders: 0,
        enquiries: 0,
        revenue: 0,
        stock: 0,
        lowStock: 0,
    });

    const [orders, setOrders] = useState([]);
    const [chats, setChats] = useState([]);
    const [chartData, setChartData] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [chatError, setChatError] = useState('');

    const loadDashboard = useCallback(async () => {
        setLoading(true);
        setError('');
        setChatError('');

        try {
            const results = await Promise.allSettled([
                api.get('/products?limit=1000'),
                api.get('/orders?limit=1000'),
                api.get('/enquiries?limit=5'),
                api.get('/chats?limit=5'),
            ]);

            const productsResponse =
                results[0].status === 'fulfilled'
                    ? results[0].value
                    : null;

            const ordersResponse =
                results[1].status === 'fulfilled'
                    ? results[1].value
                    : null;

            const enquiriesResponse =
                results[2].status === 'fulfilled'
                    ? results[2].value
                    : null;

            const chatsResponse =
                results[3].status === 'fulfilled'
                    ? results[3].value
                    : null;

            if (
                !productsResponse &&
                !ordersResponse &&
                !enquiriesResponse
            ) {
                throw new Error('Unable to load dashboard data.');
            }

            const products = getItems(productsResponse);
            const allOrders = getItems(ordersResponse);
            const enquiries = getItems(enquiriesResponse);
            const chatItems = getItems(chatsResponse);

            // Calculate stock.
            const totalStock = products.reduce(
                (sum, product) =>
                    sum + Number(product.stock || 0),
                0
            );

            const lowStock = products.filter(
                (product) => Number(product.stock || 0) <= 5
            ).length;

            // Calculate revenue from loaded orders.
            const totalRevenue = allOrders.reduce(
                (sum, order) =>
                    sum + Number(
                        order.total || order.totalAmount || 0
                    ),
                0
            );

            // Prepare chart data.
            const graph = buildChartData(allOrders);

            setChartData(graph);

            setOrders(
                [...allOrders]
                    .sort(
                        (a, b) =>
                            new Date(b.createdAt || 0) -
                            new Date(a.createdAt || 0)
                    )
                    .slice(0, 5)
            );

            setChats(
                [...(chatItems.length ? chatItems : enquiries)]
                    .sort(
                        (a, b) =>
                            new Date(b.createdAt || 0) -
                            new Date(a.createdAt || 0)
                    )
                    .slice(0, 5)
            );

            setData({
                products: getTotal(productsResponse, products),
                orders: getTotal(ordersResponse, allOrders),
                enquiries: getTotal(enquiriesResponse, enquiries),
                revenue: totalRevenue,
                stock: totalStock,
                lowStock,
            });

            if (!chatsResponse && !enquiriesResponse) {
                setChatError('Unable to load customer messages.');
            } else if (!chatsResponse) {
                setChatError(
                    'Chat API is not available. Showing customer enquiries instead.'
                );
            }
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                'Unable to load dashboard data.'
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadDashboard();
    }, [loadDashboard]);

    const stats = [
        {
            title: 'Total Products',
            value: data.products.toLocaleString('en-IN'),
            icon: Package,
            color: 'bg-blue-50 text-blue-700',
        },
        {
            title: 'Total Orders',
            value: data.orders.toLocaleString('en-IN'),
            icon: ShoppingCart,
            color: 'bg-purple-50 text-purple-700',
        },
        {
            title: 'Customer Enquiries',
            value: data.enquiries.toLocaleString('en-IN'),
            icon: MessageSquare,
            color: 'bg-orange-50 text-orange-700',
        },
        {
            title: 'Order Value',
            value: formatCurrency(data.revenue),
            icon: IndianRupee,
            color: 'bg-green-50 text-green-700',
        },
    ];

    return (
        <main className="min-w-0 space-y-7">

            {/* HEADER */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-wider text-green-700">
                        Shubhvika
                    </p>

                    <h1 className="mt-2 text-3xl font-extrabold">
                        Dashboard Overview
                    </h1>

                    <p className="muted mt-2">
                        Manage your products, stock, orders and customers.
                    </p>
                </div>

                <div className="flex flex-wrap gap-2">
                    <button
                        type="button"
                        onClick={loadDashboard}
                        disabled={loading}
                        className="btn btn-outline"
                    >
                        <RefreshCw
                            size={16}
                            className={loading ? 'animate-spin' : ''}
                        />
                        Refresh
                    </button>

                    <Link
                        to="/admin/products/add"
                        className="btn btn-primary"
                    >
                        <Plus size={17} />
                        Add Product
                    </Link>
                </div>
            </div>

            {/* ERROR */}
            {error && (
                <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                >
                    {error}
                </div>
            )}

            {/* STATISTICS */}
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map(({ title, value, icon: Icon, color }) => (
                    <article
                        key={title}
                        className="card min-w-0 p-5"
                    >
                        <div className="flex items-center justify-between gap-3">
                            <p className="text-sm muted">{title}</p>

                            <span
                                className={`grid h-11 w-11 place-items-center rounded-xl ${color}`}
                            >
                                <Icon size={21} />
                            </span>
                        </div>

                        <p className="mt-4 break-words text-3xl font-extrabold">
                            {loading ? '—' : value}
                        </p>
                    </article>
                ))}
            </section>

            {/* STOCK CARDS */}
            <section className="grid gap-4 md:grid-cols-2">
                <article className="card flex items-center justify-between gap-4 p-6">
                    <div>
                        <p className="text-sm muted">
                            Current Project Stock
                        </p>

                        <h2 className="mt-2 text-3xl font-extrabold">
                            {loading
                                ? '—'
                                : data.stock.toLocaleString('en-IN')}
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Total units in loaded products
                        </p>
                    </div>

                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-green-50 text-green-700">
                        <Boxes size={28} />
                    </span>
                </article>

                <article className="card flex items-center justify-between gap-4 p-6">
                    <div>
                        <p className="text-sm muted">
                            Low Stock Products
                        </p>

                        <h2 className="mt-2 text-3xl font-extrabold">
                            {loading ? '—' : data.lowStock}
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Products with 5 or fewer units
                        </p>
                    </div>

                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-orange-50 text-orange-600">
                        <AlertTriangle size={28} />
                    </span>
                </article>
            </section>

            {/* GRAPHS */}
            <section className="grid gap-6 xl:grid-cols-2">

                {/* SALES GRAPH */}
                <div className="card min-w-0 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-lg font-bold">
                                Sales Overview
                            </h2>

                            <p className="muted mt-1 text-sm">
                                Daily sales for the last 7 days
                            </p>
                        </div>

                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-green-50 text-green-700">
                            <TrendingUp size={20} />
                        </span>
                    </div>

                    <div className="mt-6 h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart
                                data={chartData}
                                margin={{
                                    top: 10,
                                    right: 10,
                                    left: 0,
                                    bottom: 0,
                                }}
                            >
                                <defs>
                                    <linearGradient
                                        id="salesGradient"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >
                                        <stop
                                            offset="5%"
                                            stopColor="#15803d"
                                            stopOpacity={0.3}
                                        />

                                        <stop
                                            offset="95%"
                                            stopColor="#15803d"
                                            stopOpacity={0}
                                        />
                                    </linearGradient>
                                </defs>

                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    vertical={false}
                                    stroke="#e5e7eb"
                                />

                                <XAxis
                                    dataKey="date"
                                    tick={{ fontSize: 12 }}
                                    axisLine={false}
                                    tickLine={false}
                                />

                                <YAxis
                                    tick={{ fontSize: 12 }}
                                    axisLine={false}
                                    tickLine={false}
                                    tickFormatter={(value) =>
                                        value >= 1000
                                            ? `₹${value / 1000}k`
                                            : `₹${value}`
                                    }
                                />

                                <Tooltip content={<SalesTooltip />} />

                                <Area
                                    type="monotone"
                                    dataKey="sales"
                                    name="Sales"
                                    stroke="#15803d"
                                    strokeWidth={3}
                                    fill="url(#salesGradient)"
                                    activeDot={{ r: 6 }}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
                        <CalendarDays size={15} />
                        Last 7 calendar days
                    </div>
                </div>

                {/* ORDERS GRAPH */}
                <div className="card min-w-0 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-lg font-bold">
                                Orders Analytics
                            </h2>

                            <p className="muted mt-1 text-sm">
                                Daily order count for the last 7 days
                            </p>
                        </div>

                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-700">
                            <ShoppingCart size={20} />
                        </span>
                    </div>

                    <div className="mt-6 h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={chartData}
                                margin={{
                                    top: 10,
                                    right: 10,
                                    left: 0,
                                    bottom: 0,
                                }}
                            >
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    vertical={false}
                                    stroke="#e5e7eb"
                                />

                                <XAxis
                                    dataKey="date"
                                    tick={{ fontSize: 12 }}
                                    axisLine={false}
                                    tickLine={false}
                                />

                                <YAxis
                                    allowDecimals={false}
                                    tick={{ fontSize: 12 }}
                                    axisLine={false}
                                    tickLine={false}
                                />

                                <Tooltip content={<OrdersTooltip />} />

                                <Legend />

                                <Bar
                                    dataKey="orders"
                                    name="Orders"
                                    fill="#2563eb"
                                    radius={[6, 6, 0, 0]}
                                    maxBarSize={42}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
                        <CalendarDays size={15} />
                        Last 7 calendar days
                    </div>
                </div>
            </section>

            {/* RECENT ORDERS */}
            <section className="card min-w-0 overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                    <div>
                        <h2 className="text-lg font-bold">
                            Recent Orders
                        </h2>

                        <p className="muted mt-1 text-sm">
                            Latest customer orders
                        </p>
                    </div>

                    <Link
                        to="/admin/orders"
                        className="flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-800"
                    >
                        View all
                        <ArrowRight size={16} />
                    </Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[650px] text-sm">
                        <thead className="bg-green-50">
                            <tr>
                                <th className="p-4 text-left">Order ID</th>
                                <th className="p-4 text-left">Customer</th>
                                <th className="p-4 text-left">Date</th>
                                <th className="p-4 text-left">Amount</th>
                                <th className="p-4 text-left">Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {orders.map((order, index) => (
                                <tr
                                    key={order._id || order.id || index}
                                    className="border-t"
                                >
                                    <td className="p-4 font-semibold">
                                        #
                                        {String(
                                            order.orderNumber ||
                                            order._id ||
                                            order.id ||
                                            'N/A'
                                        ).slice(-8)}
                                    </td>

                                    <td className="p-4">
                                        {order.customer?.name ||
                                            order.user?.name ||
                                            order.name ||
                                            order.customerName ||
                                            'Customer'}
                                    </td>

                                    <td className="p-4">
                                        {order.createdAt
                                            ? new Date(
                                                order.createdAt
                                            ).toLocaleDateString('en-IN')
                                            : '—'}
                                    </td>

                                    <td className="p-4 font-semibold">
                                        {formatCurrency(
                                            order.total ||
                                            order.totalAmount
                                        )}
                                    </td>

                                    <td className="p-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(order.status)}`}
                                        >
                                            {order.status || 'Pending'}
                                        </span>
                                    </td>
                                </tr>
                            ))}

                            {!loading && orders.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="5"
                                        className="p-8 text-center muted"
                                    >
                                        No orders found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* QUICK ACTIONS */}
            <section className="card p-6">
                <h2 className="text-lg font-bold">
                    Quick Actions
                </h2>

                <p className="muted mt-2 text-sm">
                    Manage your store from one place.
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                        to="/admin/products/add"
                        className="btn btn-primary"
                    >
                        <Plus size={16} />
                        Add Product
                    </Link>

                    <Link
                        to="/admin/products"
                        className="btn btn-outline"
                    >
                        <Package size={16} />
                        Manage Products
                    </Link>

                    <Link
                        to="/admin/orders"
                        className="btn btn-outline"
                    >
                        <ShoppingCart size={16} />
                        Manage Orders
                    </Link>

                    <Link
                        to="/admin/enquiries"
                        className="btn btn-outline"
                    >
                        <MessageSquare size={16} />
                        Customer Enquiries
                    </Link>
                </div>
            </section>

        </main>
    );
}
