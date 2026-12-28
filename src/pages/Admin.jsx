
import { useEffect, useState, useCallback } from 'react';
import { Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import api from '../services/api';

const PAGE_SIZE = 10;

const blankProduct = {
    name: '',
    category: 'Insecticides',
    shortDescription: '',
    description: '',
    price: 0,
    stock: 0,
    images: [],
    featured: false,
};

function Pagination({ currentPage, totalPages, onPageChange }) {
    if (totalPages <= 1) return null;

    const getPages = () => {
        if (totalPages <= 5) {
            return Array.from({ length: totalPages }, (_, i) => i + 1);
        }

        if (currentPage <= 2) {
            return [1, 2, 'right-dots', totalPages];
        }

        if (currentPage >= totalPages - 1) {
            return [1, 'left-dots', totalPages - 1, totalPages];
        }

        return [
            1,
            'left-dots',
            currentPage - 1,
            currentPage,
            currentPage + 1,
            'right-dots',
            totalPages,
        ];
    };

    return (
        <div className="mt-5 w-full border-t border-gray-200 pt-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="whitespace-nowrap text-sm text-gray-500">
                    Page <b className="text-gray-900">{currentPage}</b> of{' '}
                    <b className="text-gray-900">{totalPages}</b>
                </p>

                <div className="flex flex-wrap items-center justify-start gap-1.5 sm:justify-end">
                    <button
                        type="button"
                        aria-label="Previous page"
                        disabled={currentPage === 1}
                        onClick={() => onPageChange(currentPage - 1)}
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        <ChevronLeft size={18} />
                    </button>

                    {getPages().map((page) =>
                        typeof page === 'number' ? (
                            <button
                                type="button"
                                key={page}
                                aria-current={currentPage === page ? 'page' : undefined}
                                onClick={() => onPageChange(page)}
                                className={`h-10 min-w-10 rounded-lg border px-3 text-sm font-semibold ${currentPage === page
                                        ? 'border-green-700 bg-green-700 text-white'
                                        : 'border-gray-200 bg-white text-gray-700 hover:bg-green-50'
                                    }`}
                            >
                                {page}
                            </button>
                        ) : (
                            <span
                                key={page}
                                className="w-6 text-center text-gray-400"
                            >
                                ...
                            </span>
                        )
                    )}

                    <button
                        type="button"
                        aria-label="Next page"
                        disabled={currentPage === totalPages}
                        onClick={() => onPageChange(currentPage + 1)}
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        <ChevronRight size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function AdminProducts() {
    const [items, setItems] = useState([]);
    const [form, setForm] = useState(blankProduct);
    const [editing, setEditing] = useState(null);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalItems, setTotalItems] = useState(0);

    const load = useCallback(async (page = currentPage) => {
        setLoading(true);

        try {
            const response = await api.get(
                `/products?page=${page}&limit=${PAGE_SIZE}`
            );

            const data = response.data;

            setItems(data.items || []);
            setTotalItems(
                data.pagination?.totalItems ??
                data.totalItems ??
                data.total ??
                0
            );
            setTotalPages(
                data.pagination?.totalPages ??
                data.totalPages ??
                1
            );
        } catch (error) {
            setMessage(
                error.response?.data?.message || 'Unable to load products.'
            );
        } finally {
            setLoading(false);
        }
    }, [currentPage]);

    useEffect(() => {
        load(currentPage);
    }, [currentPage, load]);

    const updateForm = (field, value) => {
        setForm((previous) => ({
            ...previous,
            [field]: value,
        }));
    };

    const submit = async (event) => {
        event.preventDefault();
        setSaving(true);
        setMessage('');

        try {
            if (editing) {
                await api.put(`/products/${editing}`, form);
                setMessage('Product updated successfully.');
            } else {
                await api.post('/products', form);
                setMessage('Product created successfully.');
            }

            setForm({ ...blankProduct });
            setEditing(null);

            // Reload the first page after creating or updating.
            setCurrentPage(1);
            await load(1);
        } catch (error) {
            setMessage(
                error.response?.data?.message || 'Could not save product.'
            );
        } finally {
            setSaving(false);
        }
    };

    const edit = (product) => {
        setEditing(product._id);

        setForm({
            ...blankProduct,
            ...product,
            images: product.images || [],
        });

        setMessage('');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const cancelEdit = () => {
        setEditing(null);
        setForm({ ...blankProduct });
        setMessage('');
    };

    const remove = async (id) => {
        if (!window.confirm('Archive this product?')) return;

        try {
            await api.delete(`/products/${id}`);
            setMessage('Product archived successfully.');

            // If the last item on a page was deleted, move back one page.
            const nextPage =
                items.length === 1 && currentPage > 1
                    ? currentPage - 1
                    : currentPage;

            setCurrentPage(nextPage);
            await load(nextPage);
        } catch (error) {
            setMessage(
                error.response?.data?.message || 'Could not archive product.'
            );
        }
    };

    const changePage = (page) => {
        if (page < 1 || page > totalPages || page === currentPage) return;
        setCurrentPage(page);
    };

    return (
        <main className="min-w-0">
            <div>
                <h1 className="text-3xl font-extrabold">Products</h1>
                <p className="muted mt-2">
                    Create, update and manage your product catalogue.
                </p>
            </div>

            {message && (
                <p
                    role="status"
                    className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-800"
                >
                    {message}
                </p>
            )}

            <form
                onSubmit={submit}
                className="card mt-6 grid gap-3 p-6 md:grid-cols-2"
            >
                <h2 className="font-bold md:col-span-2">
                    {editing ? 'Edit product' : 'Add a product'}
                </h2>

                <input
                    required
                    className="field"
                    placeholder="Product name"
                    value={form.name}
                    onChange={(e) => updateForm('name', e.target.value)}
                />

                <select
                    className="field"
                    value={form.category}
                    onChange={(e) => updateForm('category', e.target.value)}
                >
                    {[
                        'Insecticides',
                        'Herbicides',
                        'Fungicides',
                        'Plant Growth Regulators',
                        'Others',
                    ].map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>

                <input
                    className="field"
                    placeholder="Short description"
                    value={form.shortDescription || ''}
                    onChange={(e) =>
                        updateForm('shortDescription', e.target.value)
                    }
                />

                <input
                    className="field"
                    placeholder="Image URL (optional)"
                    value={form.images?.[0] || ''}
                    onChange={(e) =>
                        updateForm(
                            'images',
                            e.target.value ? [e.target.value] : []
                        )
                    }
                />

                <input
                    type="number"
                    min="0"
                    className="field"
                    placeholder="Price (INR)"
                    value={form.price}
                    onChange={(e) =>
                        updateForm('price', Number(e.target.value))
                    }
                />

                <input
                    type="number"
                    min="0"
                    className="field"
                    placeholder="Stock"
                    value={form.stock}
                    onChange={(e) =>
                        updateForm('stock', Number(e.target.value))
                    }
                />

                <textarea
                    className="field md:col-span-2"
                    rows="3"
                    placeholder="Full product description"
                    value={form.description || ''}
                    onChange={(e) =>
                        updateForm('description', e.target.value)
                    }
                />

                <label className="flex items-center gap-2 text-sm md:col-span-2">
                    <input
                        type="checkbox"
                        checked={Boolean(form.featured)}
                        onChange={(e) =>
                            updateForm('featured', e.target.checked)
                        }
                    />
                    Featured product
                </label>

                <div className="flex flex-wrap items-center gap-3 md:col-span-2">
                    <button
                        type="submit"
                        disabled={saving}
                        className="btn btn-primary disabled:opacity-50"
                    >
                        {saving
                            ? 'Saving...'
                            : editing
                                ? 'Update product'
                                : 'Create product'}
                    </button>

                    {editing && (
                        <button
                            type="button"
                            onClick={cancelEdit}
                            className="btn btn-outline"
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>

            <section className="card mt-6 min-w-0 overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-2 p-4">
                    <h2 className="text-lg font-bold">
                        All Products ({totalItems})
                    </h2>

                    <p className="muted text-sm">
                        Showing {items.length} of {totalItems}
                    </p>
                </div>

                <div className="w-full overflow-x-auto">
                    <table className="w-full min-w-[650px] text-sm">
                        <thead className="bg-green-50">
                            <tr>
                                <th className="p-4 text-left">Product</th>
                                <th className="p-4 text-left">Category</th>
                                <th className="p-4 text-left">Price</th>
                                <th className="p-4 text-left">Stock</th>
                                <th className="p-4 text-center">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {items.map((product) => (
                                <tr className="border-t" key={product._id}>
                                    <td className="p-4 font-semibold">
                                        {product.name}
                                    </td>

                                    <td className="p-4">
                                        {product.category}
                                    </td>

                                    <td className="p-4">
                                        ₹
                                        {Number(
                                            product.price || 0
                                        ).toLocaleString('en-IN')}
                                    </td>

                                    <td className="p-4">
                                        {product.stock}
                                    </td>

                                    <td className="p-4 text-center">
                                        <button
                                            type="button"
                                            onClick={() => edit(product)}
                                            className="mr-4 font-bold text-forest"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => remove(product._id)}
                                            className="text-red-500"
                                            aria-label={`Delete ${product.name}`}
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {!loading && items.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="5"
                                        className="p-8 text-center muted"
                                    >
                                        No products found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {loading && (
                    <p className="p-6 text-center muted">
                        Loading products...
                    </p>
                )}

                <div className="w-full px-5 pb-5">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={changePage}
                    />
                </div>
            </section>
        </main>
    );
}
