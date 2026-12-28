
import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import api from '../services/api.js';
import AdminPagination from './AdminPagination.jsx';

const PAGE_SIZES = [10, 20, 50, 100];

export default function AdminEnquiries() {
    const [items, setItems] = useState([]);
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    // Fetch enquiries
    useEffect(() => {
        let live = true;

        (async () => {
            try {
                setLoading(true);

                const response = await api.get('/enquiries');

                if (live) {
                    setItems(response.data?.items || []);
                }
            } catch (error) {
                if (live) {
                    setMessage(
                        error.response?.data?.message ||
                        'Unable to load enquiries.'
                    );
                }
            } finally {
                if (live) setLoading(false);
            }
        })();

        return () => {
            live = false;
        };
    }, []);

    // Update enquiry status
    const update = async (id, status) => {
        try {
            await api.patch(`/enquiries/${id}`, { status });

            setItems((old) =>
                old.map((item) =>
                    item._id === id
                        ? { ...item, status }
                        : item
                )
            );

            setMessage('');
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                'Could not update enquiry.'
            );
        }
    };

    // Search enquiries
    const filteredItems = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) return items;

        return items.filter((item) =>
            [
                item.name,
                item.email,
                item.phone,
                item.subject,
                item.message,
                item.status,
            ]
                .filter(Boolean)
                .some((value) =>
                    String(value).toLowerCase().includes(query)
                )
        );
    }, [items, search]);

    // Pagination
    const total = filteredItems.length;

    const totalPages = Math.max(
        1,
        Math.ceil(total / pageSize)
    );

    const visible = filteredItems.slice(
        (page - 1) * pageSize,
        page * pageSize
    );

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

            {/* Page Header */}
            <div>
                <h1 className="text-3xl font-extrabold">
                    Enquiries
                </h1>

                <p className="muted mt-2">
                    Manage messages received from customers.
                </p>
            </div>

            {/* Error Message */}
            {message && (
                <p
                    role="alert"
                    className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700"
                >
                    {message}
                </p>
            )}

            {/* Enquiries Section */}
            <section className="card mt-6 min-w-0 overflow-hidden">

                {/* Search and Page Size */}
                <div className="p-4">

                    <h2 className="mb-4 text-lg font-bold">
                        Customer Enquiries ({total.toLocaleString('en-IN')})
                    </h2>

                    <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center">

                        {/* Search Box First */}
                        <div className="relative min-w-0 flex-1">

                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="text"
                                className="field w-full !pl-10"
                                placeholder="Search enquiries..."
                                value={search}
                                onChange={(event) =>
                                    updateSearch(event.target.value)
                                }
                            />

                        </div>

                        {/* Show Per Page Second */}
                        <label className="flex shrink-0 items-center gap-2 whitespace-nowrap text-sm">

                            Show

                            <select
                                aria-label="Enquiries per page"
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

                {/* Enquiry Cards */}
                <div className="grid gap-4 p-4">

                    {visible.map((item) => (
                        <article
                            className="card p-5"
                            key={item._id}
                        >

                            <div className="flex flex-wrap items-start justify-between gap-3">

                                {/* Customer Details */}
                                <div className="min-w-0">

                                    <b className="break-words">
                                        {item.subject || 'General enquiry'}
                                        {' · '}
                                        {item.name}
                                    </b>

                                    <p className="muted mt-1 break-words text-sm">
                                        {item.email}
                                        {item.phone ? ` · ${item.phone}` : ''}
                                    </p>

                                </div>

                                {/* Status */}
                                <select
                                    aria-label={`Status for ${item.name}`}
                                    className="field !w-36 !py-2"
                                    value={item.status || 'new'}
                                    onChange={(event) =>
                                        update(item._id, event.target.value)
                                    }
                                >
                                    <option value="new">New</option>
                                    <option value="contacted">Contacted</option>
                                    <option value="closed">Closed</option>
                                </select>

                            </div>

                            {/* Message */}
                            <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-6">
                                {item.message}
                            </p>

                        </article>
                    ))}

                    {/* Loading */}
                    {loading && (
                        <div className="card p-8 text-center muted">
                            Loading enquiries...
                        </div>
                    )}

                    {/* Empty */}
                    {!loading && !total && (
                        <div className="card p-8 text-center muted">
                            {search
                                ? 'No matching enquiries found.'
                                : 'No enquiries received.'}
                        </div>
                    )}

                </div>

                {/* Bottom Pagination */}
                {!loading && total > 0 && (
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t px-5 py-4">

                        <p className="muted text-sm">
                            Showing{' '}
                            {(page - 1) * pageSize + 1}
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
                )}

            </section>
        </main>
    );
}
