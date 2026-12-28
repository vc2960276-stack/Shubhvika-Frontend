import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import api from '../services/api.js';
import AdminPagination from './AdminPagination.jsx';

const PAGE_SIZES = [20, 50, 100, 200];
const ORDER_STATUSES = [
  'pending',
  'confirmed',
  'processing',
  'shipped',
  'delivered',
  'cancelled',
];

const formatCurrency = (amount) => `₹${Number(amount || 0).toLocaleString('en-IN')}`;

const formatAddress = (address = {}) => [
  address.address,
  [address.city, address.state, address.pincode].filter(Boolean).join(', '),
].filter(Boolean);

export default function AdminOrders() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [expandedOrderId, setExpandedOrderId] = useState(null);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  useEffect(() => {
    let active = true;

    const fetchOrders = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await api.get('/orders');
        if (active) setItems(response.data?.items || []);
      } catch (requestError) {
        if (active) {
          setError(requestError.response?.data?.message || 'Unable to load orders.');
          setItems([]);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchOrders();
    return () => {
      active = false;
    };
  }, []);

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return items;

    return items.filter((order) => {
      const address = order.shippingAddress || {};
      const searchableFields = [
        order.orderNumber,
        order._id,
        order.customer?.name,
        order.customerName,
        order.customer?.email,
        order.status,
        order.paymentStatus,
        address.name,
        address.phone,
        ...formatAddress(address),
        ...(order.items || []).map((item) => item.name),
      ];

      return searchableFields.some((value) => (
        value && String(value).toLowerCase().includes(query)
      ));
    });
  }, [items, search]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const visibleItems = filteredItems.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const updateStatus = async (id, status) => {
    setUpdatingOrderId(id);
    setMessage('');
    setError('');

    try {
      await api.patch(`/orders/${id}/status`, { status });
      setItems((orders) => orders.map((order) => (
        order._id === id ? { ...order, status } : order
      )));
      setMessage(`Order status updated to ${status}.`);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Could not update order status.');
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const updateSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  const updatePageSize = (value) => {
    setPageSize(Number(value));
    setPage(1);
  };

  return (
    <main className="min-w-0">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-green-700">
          Store management
        </p>
        <h1 className="mt-2 text-3xl font-extrabold">Orders</h1>
        <p className="muted mt-2">Review customer purchases, delivery details, and order status.</p>
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}
      {message && (
        <p role="status" className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-800">
          {message}
        </p>
      )}

      <section className="card mt-6 min-w-0 overflow-hidden">
        <div className="grid gap-3 p-4 xl:grid-cols-[auto_minmax(0,1fr)] xl:items-center">
          <h2 className="whitespace-nowrap text-lg font-bold">
            All Orders ({filteredItems.length.toLocaleString('en-IN')})
          </h2>
          <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-center">
            <label className="flex shrink-0 items-center gap-2 whitespace-nowrap text-sm">
              Show
              <select
                aria-label="Orders per page"
                className="field !w-[88px] !py-2"
                value={pageSize}
                onChange={(event) => updatePageSize(event.target.value)}
              >
                {PAGE_SIZES.map((size) => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
              per page
            </label>
            <div className="relative min-w-0 flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="search"
                aria-label="Search orders"
                className="field w-full !pl-10"
                placeholder="Search order, customer, product, or address..."
                value={search}
                onChange={(event) => updateSearch(event.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[800px] text-sm">
            <thead className="bg-green-50">
              <tr>
                {['Order', 'Customer', 'Date', 'Items', 'Total', 'Status', 'Details'].map((column) => (
                  <th key={column} className="p-4 text-left">{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visibleItems.map((order) => {
                const isExpanded = expandedOrderId === order._id;
                const itemCount = (order.items || []).reduce(
                  (count, item) => count + Number(item.quantity || 0),
                  0,
                );
                const deliveryAddress = formatAddress(order.shippingAddress);

                return (
                  <FragmentOrderRow
                    key={order._id}
                    order={order}
                    itemCount={itemCount}
                    deliveryAddress={deliveryAddress}
                    isExpanded={isExpanded}
                    isUpdating={updatingOrderId === order._id}
                    onToggle={() => setExpandedOrderId(isExpanded ? null : order._id)}
                    onStatusChange={(status) => updateStatus(order._id, status)}
                  />
                );
              })}
            </tbody>
          </table>
        </div>

        {loading && <p className="muted p-8 text-center">Loading orders...</p>}
        {!loading && !error && !filteredItems.length && (
          <p className="muted p-8 text-center">
            {search ? 'No matching orders found.' : 'No orders yet.'}
          </p>
        )}

        {!loading && filteredItems.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t px-5 py-4">
            <p className="muted text-sm">
              Showing {(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, filteredItems.length)}
              {' of '}{filteredItems.length.toLocaleString('en-IN')}
            </p>
            <AdminPagination
              page={currentPage}
              totalPages={totalPages}
              onChange={setPage}
            />
          </div>
        )}
      </section>
    </main>
  );
}

function FragmentOrderRow({
  order,
  itemCount,
  deliveryAddress,
  isExpanded,
  isUpdating,
  onToggle,
  onStatusChange,
}) {
  return (
    <>
      <tr className="border-t">
        <td className="p-4 font-bold">{order.orderNumber || order._id}</td>
        <td className="p-4">
          <p className="font-semibold">{order.customer?.name || order.customerName || 'Customer'}</p>
          {order.customer?.email && <p className="muted mt-1 text-xs">{order.customer.email}</p>}
        </td>
        <td className="p-4">
          {order.createdAt ? new Date(order.createdAt).toLocaleDateString('en-IN') : '—'}
        </td>
        <td className="p-4">{itemCount}</td>
        <td className="p-4 font-semibold">{formatCurrency(order.total)}</td>
        <td className="p-4">
          <select
            aria-label={`Status for order ${order.orderNumber || order._id}`}
            className="field !w-36 !py-2 disabled:opacity-60"
            value={order.status || 'pending'}
            disabled={isUpdating}
            onChange={(event) => onStatusChange(event.target.value)}
          >
            {ORDER_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </option>
            ))}
          </select>
        </td>
        <td className="p-4">
          <button
            type="button"
            aria-expanded={isExpanded}
            onClick={onToggle}
            className="inline-flex items-center gap-1 whitespace-nowrap font-semibold text-forest"
          >
            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            {isExpanded ? 'Hide' : 'View'}
          </button>
        </td>
      </tr>
      {isExpanded && (
        <tr className="border-t bg-gray-50">
          <td colSpan={7} className="p-5">
            <div className="grid gap-6 md:grid-cols-2">
              <section>
                <h3 className="font-bold">Order items</h3>
                <div className="mt-3 grid gap-3">
                  {(order.items || []).map((item, index) => (
                    <div key={`${item.product || item.name}-${index}`} className="flex items-center gap-3">
                      {item.image && (
                        <img
                          src={item.image}
                          alt=""
                          className="h-12 w-12 rounded-lg bg-white object-cover"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold">{item.name || 'Product'}</p>
                        <p className="muted text-sm">
                          Qty {item.quantity || 1} · {formatCurrency(item.price)} each
                        </p>
                      </div>
                      <p className="font-semibold">
                        {formatCurrency(Number(item.price || 0) * Number(item.quantity || 0))}
                      </p>
                    </div>
                  ))}
                  {!order.items?.length && <p className="muted text-sm">No item details available.</p>}
                </div>
              </section>

              <section>
                <h3 className="font-bold">Delivery and payment</h3>
                <div className="muted mt-3 space-y-1 text-sm">
                  <p className="font-semibold text-ink">
                    {order.shippingAddress?.name || order.customer?.name || order.customerName || 'Customer'}
                  </p>
                  {order.shippingAddress?.phone && <p>{order.shippingAddress.phone}</p>}
                  {deliveryAddress.length
                    ? deliveryAddress.map((line) => <p key={line}>{line}</p>)
                    : <p>Delivery address unavailable</p>}
                </div>
                <p className="mt-3 text-sm">
                  <span className="muted">Payment method: </span>
                  <span className="font-semibold">
                    {order.paymentMethod === 'cod' ? 'Cash on delivery' : order.paymentMethod || 'Not provided'}
                  </span>
                </p>
                {order.paymentStatus && (
                  <p className="mt-1 text-sm">
                    <span className="muted">Payment status: </span>
                    <span className="font-semibold capitalize">{order.paymentStatus}</span>
                  </p>
                )}
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t pt-3 text-sm">
                  <p><span className="muted">Subtotal: </span>{formatCurrency(order.subtotal)}</p>
                  <p><span className="muted">Shipping: </span>{formatCurrency(order.shipping)}</p>
                  <p className="font-bold"><span className="muted font-normal">Total: </span>{formatCurrency(order.total)}</p>
                </div>
              </section>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}
