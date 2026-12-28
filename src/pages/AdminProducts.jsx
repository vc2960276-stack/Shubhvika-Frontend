
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import api from '../services/api.js';
import AdminPagination from './AdminPagination.jsx';

const PAGE_SIZES = [20, 50, 100, 200];

export default function AdminProducts() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [messageIsError, setMessageIsError] = useState(false);

  // Load Products
  const load = useCallback(async () => {
    setLoading(true);
    setMessage('');
    setMessageIsError(false);

    try {
      const response = await api.get('/products', {
        params: {
          page,
          limit: pageSize,
          search: search.trim(),
        },
      });

      const data = response.data || {};
      const products = data.items || [];

      const productTotal = Number(
        data.pagination?.totalItems ??
        data.totalItems ??
        data.total ??
        products.length
      );

      setItems(products);
      setTotal(productTotal);

      setTotalPages(
        Math.max(
          1,
          Number(
            data.pagination?.totalPages ??
            data.totalPages ??
            data.pages
          ) || Math.ceil(productTotal / pageSize)
        )
      );
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        'Unable to load products.'
      );

      setMessageIsError(true);
      setItems([]);
      setTotal(0);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  }, [page, pageSize, search]);

  useEffect(() => {
    load();
  }, [load]);

  // Search
  const updateSearch = (value) => {
    setPage(1);
    setSearch(value);
  };

  // Page Size
  const updatePageSize = (value) => {
    setPage(1);
    setPageSize(Number(value));
  };

  // Delete Product
  const remove = async (id) => {
    if (!window.confirm('Archive this product?')) return;

    try {
      await api.delete(`/products/${id}`);

      setMessage('Product archived successfully.');
      setMessageIsError(false);

      if (items.length === 1 && page > 1) {
        setPage((currentPage) => currentPage - 1);
      } else {
        load();
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        'Could not archive product.'
      );

      setMessageIsError(true);
    }
  };

  return (
    <main className="min-w-0">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">

        <div>
          <h1 className="text-3xl font-extrabold">
            Products
          </h1>

          <p className="muted mt-2">
            Manage your product catalogue.
          </p>
        </div>

        <Link
          to="/admin/products/add"
          className="btn btn-primary"
        >
          <Plus size={17} />
          Add Product
        </Link>

      </div>

      {/* Messages */}
      {message && (
        <p
          role={messageIsError ? 'alert' : 'status'}
          className={`mt-4 rounded-lg p-3 text-sm ${messageIsError
              ? 'bg-red-50 text-red-700'
              : 'bg-green-50 text-green-800'
            }`}
        >
          {message}
        </p>
      )}

      {/* Products Section */}
      <section className="card mt-6 min-w-0 overflow-hidden">

        {/* Search and Pagination Controls */}
        <div className="p-4">

          <h2 className="mb-4 text-lg font-bold">
            All Products ({total.toLocaleString('en-IN')})
          </h2>

          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center">

            {/* Search Box - First */}
            <input
              type="text"
              className="field min-w-0 w-full flex-1"
              placeholder="Search products..."
              value={search}
              onChange={(event) =>
                updateSearch(event.target.value)
              }
            />

            {/* Show Per Page - Second */}
            <label className="flex shrink-0 items-center gap-2 whitespace-nowrap text-sm">

              Show

              <select
                aria-label="Products per page"
                className="field !w-[88px] !py-2"
                value={pageSize}
                onChange={(event) =>
                  updatePageSize(event.target.value)
                }
              >
                {PAGE_SIZES.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>

              per page

            </label>

          </div>
        </div>

        {/* Products Table */}
        <div className="w-full overflow-x-auto">

          <table className="w-full min-w-[650px] text-sm">

            <thead className="bg-green-50">
              <tr>
                {[
                  'Product',
                  'Category',
                  'Price',
                  'Stock',
                  'Actions',
                ].map((column) => (
                  <th
                    key={column}
                    className="p-4 text-left"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>

              {items.map((product) => (
                <tr
                  key={product._id}
                  className="border-t"
                >

                  <td className="p-4 font-semibold">
                    {product.name}
                  </td>

                  <td className="p-4">
                    {product.category}
                  </td>

                  <td className="p-4">
                    ₹
                    {Number(product.price || 0).toLocaleString('en-IN')}
                  </td>

                  <td className="p-4">
                    {product.stock}
                  </td>

                  <td className="p-4">

                    {/* Edit */}
                    <Link
                      className="mr-4 inline-flex items-center gap-1 font-bold text-forest"
                      to={`/admin/products/edit/${product._id}`}
                    >
                      <Pencil size={15} />
                      Edit
                    </Link>

                    {/* Delete */}
                    <button
                      onClick={() => remove(product._id)}
                      className="inline-flex items-center gap-1 text-red-500"
                    >
                      <Trash2 size={15} />
                      Delete
                    </button>

                  </td>

                </tr>
              ))}

            </tbody>
          </table>
        </div>

        {/* Loading */}
        {loading && (
          <p className="muted p-6 text-center">
            Loading products...
          </p>
        )}

        {/* Empty State */}
        {!loading && !items.length && !messageIsError && (
          <p className="muted p-8 text-center">
            No products found.
          </p>
        )}

        {/* Bottom Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 pb-5">

          <p className="muted text-sm">
            Showing{' '}
            {total ? (page - 1) * pageSize + 1 : 0}
            {'–'}
            {Math.min(page * pageSize, total)}
            {' of '}
            {total.toLocaleString('en-IN')}
          </p>

          <AdminPagination
            page={page}
            totalPages={totalPages}
            onChange={setPage}
          />

        </div>

      </section>
    </main>
  );
}
