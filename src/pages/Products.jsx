import { useEffect, useMemo, useRef, useState } from 'react';
import {
    ChevronDown,
    Filter,
    RefreshCw,
    RotateCcw,
    Search,
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

import api from '../services/api';
import ProductCard from '../components/ProductCard';

const PAGE_SIZE = 9;
const INITIAL_CATEGORY_COUNT = 6;
const INITIAL_BRAND_COUNT = 6;

function getVisiblePages(currentPage, totalPages) {
    if (totalPages <= 5) {
        return Array.from({ length: totalPages }, (_, index) => index + 1);
    }

    if (currentPage <= 3) return [1, 2, 3, 4, 'ellipsis', totalPages];
    if (currentPage >= totalPages - 2) {
        return [1, 'ellipsis', totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }

    return [1, 'ellipsis', currentPage - 1, currentPage, currentPage + 1, 'ellipsis', totalPages];
}

export default function Products() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [items, setItems] = useState([]);
    const [totalProducts, setTotalProducts] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [loadError, setLoadError] = useState('');
    const [filterError, setFilterError] = useState('');
    const [filterOptions, setFilterOptions] = useState({
        categories: [],
        legacyCategories: [],
        brands: [],
        priceRange: { min: 0, max: 0 },
    });

    const [search, setSearch] = useState(() => searchParams.get('search') || '');
    const [category, setCategory] = useState(() => (
        searchParams.get('categoryId') || searchParams.get('category') || ''
    ));
    const [brand, setBrand] = useState(() => searchParams.get('brand') || '');
    const [brandSearch, setBrandSearch] = useState('');
    const [minPrice, setMinPrice] = useState(() => searchParams.get('minPrice') || '');
    const [maxPrice, setMaxPrice] = useState(() => searchParams.get('maxPrice') || '');
    const [draftMinPrice, setDraftMinPrice] = useState(0);
    const [draftMaxPrice, setDraftMaxPrice] = useState(0);
    const [showAllCategories, setShowAllCategories] = useState(false);
    const [showAllBrands, setShowAllBrands] = useState(false);
    const [showMobileFilters, setShowMobileFilters] = useState(false);

    const [currentPage, setCurrentPage] = useState(() => {
        const page = Number(searchParams.get('page'));
        return Number.isInteger(page) && page > 0 ? page : 1;
    });
    const [retryCount, setRetryCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const requestInFlightRef = useRef(false);
    const restoredScrollRef = useRef(false);

    const categoryOptions = useMemo(() => [
        ...filterOptions.categories.map((item) => ({
            id: item._id,
            name: item.name,
            count: item.count,
        })),
        ...filterOptions.legacyCategories.map((item) => ({
            id: `legacy:${item.name}`,
            name: item.name,
            count: item.count,
        })),
    ], [filterOptions]);

    const visibleCategories = showAllCategories
        ? categoryOptions
        : categoryOptions.slice(0, INITIAL_CATEGORY_COUNT);
    const matchingBrands = filterOptions.brands.filter((item) => (
        item.name.toLowerCase().includes(brandSearch.trim().toLowerCase())
    ));
    const visibleBrands = showAllBrands
        ? matchingBrands
        : matchingBrands.slice(0, INITIAL_BRAND_COUNT);
    const priceBounds = filterOptions.priceRange;
    const activeFilterCount = Number(Boolean(category)) + Number(Boolean(brand)) +
        Number(minPrice !== '' || maxPrice !== '');

    useEffect(() => {
        let active = true;
        api.get('/products/filters')
            .then(({ data }) => {
                if (!active) return;
                const nextOptions = {
                    categories: data.categories || [],
                    legacyCategories: data.legacyCategories || [],
                    brands: data.brands || [],
                    priceRange: data.priceRange || { min: 0, max: 0 },
                };
                setFilterOptions(nextOptions);
                setDraftMinPrice(Number(nextOptions.priceRange.min) || 0);
                setDraftMaxPrice(Number(nextOptions.priceRange.max) || 0);
                setFilterError('');
            })
            .catch((error) => {
                if (active) {
                    console.error('Could not load product filters:', error);
                    setFilterError(error.response?.data?.message || 'Unable to load filter options.');
                }
            });

        return () => {
            active = false;
        };
    }, []);

    useEffect(() => {
        let active = true;

        const fetchProducts = async () => {
            requestInFlightRef.current = true;
            setLoadError('');
            setLoading(true);

            const params = {
                search: search.trim(),
                page: currentPage,
                limit: PAGE_SIZE,
            };
            const selectedCategory = categoryOptions.find((item) => (
                item.id === category || item.name.toLowerCase() === category.toLowerCase()
            ));
            if (selectedCategory) {
                if (selectedCategory.id.startsWith('legacy:')) {
                    params.category = selectedCategory.name;
                } else {
                    params.categoryId = selectedCategory.id;
                    params.category = selectedCategory.name;
                }
            } else if (category) {
                params.category = category;
            }
            if (brand) params.brand = brand;
            if (minPrice !== '') params.minPrice = minPrice;
            if (maxPrice !== '') params.maxPrice = maxPrice;

            try {
                const response = await api.get('/products', { params });
                if (active) {
                    const nextItems = response.data.items || [];
                    setItems(nextItems);
                    setTotalProducts(Number(response.data.total) || 0);
                    setTotalPages(Math.max(1, Number(response.data.pages) || 1));
                    if (currentPage > Math.max(1, Number(response.data.pages) || 1)) {
                        setCurrentPage(Math.max(1, Number(response.data.pages) || 1));
                    }
                }
            } catch (error) {
                if (active) {
                    setLoadError(error.response?.data?.message || 'Unable to load products.');
                    setItems([]);
                    setTotalProducts(0);
                    setTotalPages(1);
                }
            } finally {
                if (active) {
                    requestInFlightRef.current = false;
                    setLoading(false);
                }
            }
        };

        fetchProducts();

        return () => {
            active = false;
        };
    }, [search, category, brand, minPrice, maxPrice, currentPage, retryCount, categoryOptions]);

    useEffect(() => {
        if (loading || !items.length || restoredScrollRef.current) return;
        let savedScrollPosition = null;
        try {
            savedScrollPosition = sessionStorage.getItem('se-products-scroll-y');
            sessionStorage.removeItem('se-products-scroll-y');
        } catch (error) {
            console.error('Could not restore catalogue scroll position:', error);
            return;
        }
        if (savedScrollPosition === null) return;
        const scrollPosition = Number(savedScrollPosition);
        if (!Number.isFinite(scrollPosition)) return;
        restoredScrollRef.current = true;
        requestAnimationFrame(() => window.scrollTo({ top: scrollPosition, left: 0 }));
    }, [items, loading]);

    const resetPagination = () => {
        requestInFlightRef.current = false;
        setItems([]);
        setTotalProducts(0);
        setTotalPages(1);
        setCurrentPage(1);
    };

    useEffect(() => {
        const nextSearch = searchParams.get('search') || '';
        const nextCategory = searchParams.get('categoryId') || searchParams.get('category') || '';
        const nextBrand = searchParams.get('brand') || '';
        const nextMinPrice = searchParams.get('minPrice') || '';
        const nextMaxPrice = searchParams.get('maxPrice') || '';
        const parsedPage = Number(searchParams.get('page'));
        const nextPage = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
        if (
            nextSearch === search &&
            nextCategory === category &&
            nextBrand === brand &&
            nextMinPrice === minPrice &&
            nextMaxPrice === maxPrice &&
            nextPage === currentPage
        ) return;

        resetPagination();
        setSearch(nextSearch);
        setCategory(nextCategory);
        setBrand(nextBrand);
        setMinPrice(nextMinPrice);
        setMaxPrice(nextMaxPrice);
        setCurrentPage(nextPage);
        setDraftMinPrice(nextMinPrice === '' ? Number(priceBounds.min) || 0 : Number(nextMinPrice));
        setDraftMaxPrice(nextMaxPrice === '' ? Number(priceBounds.max) || 0 : Number(nextMaxPrice));
    }, [searchParams, categoryOptions]);

    const syncFilterParams = (nextFilters) => {
        const params = new URLSearchParams();
        if (nextFilters.search.trim()) params.set('search', nextFilters.search.trim());
        if (nextFilters.category) {
            const selectedCategory = categoryOptions.find((item) => (
                item.id === nextFilters.category || item.name.toLowerCase() === nextFilters.category.toLowerCase()
            ));
            if (selectedCategory && !selectedCategory.id.startsWith('legacy:')) {
                params.set('categoryId', selectedCategory.id);
                params.set('category', selectedCategory.name);
            } else {
                params.set('category', selectedCategory?.name || nextFilters.category);
            }
        }
        if (nextFilters.brand) params.set('brand', nextFilters.brand);
        if (nextFilters.minPrice !== '') params.set('minPrice', nextFilters.minPrice);
        if (nextFilters.maxPrice !== '') params.set('maxPrice', nextFilters.maxPrice);
        setSearchParams(params, { replace: true });
    };

    const updateSearch = (value) => {
        resetPagination();
        setSearch(value);
        syncFilterParams({ search: value, category, brand, minPrice, maxPrice });
    };

    const updateCategory = (value) => {
        resetPagination();
        setCategory(value);
        syncFilterParams({ search, category: value, brand, minPrice, maxPrice });
    };

    const updateBrand = (value) => {
        resetPagination();
        const nextBrand = brand === value ? '' : value;
        setBrand(nextBrand);
        syncFilterParams({ search, category, brand: nextBrand, minPrice, maxPrice });
    };

    const applyPriceRange = () => {
        const low = Math.max(Number(priceBounds.min) || 0, Number(draftMinPrice) || 0);
        const high = Math.min(Number(priceBounds.max) || 0, Number(draftMaxPrice) || 0);
        if (low > high) return;
        resetPagination();
        const nextMinPrice = low > Number(priceBounds.min) ? String(low) : '';
        const nextMaxPrice = high < Number(priceBounds.max) ? String(high) : '';
        setMinPrice(nextMinPrice);
        setMaxPrice(nextMaxPrice);
        syncFilterParams({ search, category, brand, minPrice: nextMinPrice, maxPrice: nextMaxPrice });
    };

    const choosePricePreset = (low, high) => {
        resetPagination();
        setDraftMinPrice(low);
        setDraftMaxPrice(high);
        const nextMinPrice = low > Number(priceBounds.min) ? String(low) : '';
        const nextMaxPrice = high < Number(priceBounds.max) ? String(high) : '';
        setMinPrice(nextMinPrice);
        setMaxPrice(nextMaxPrice);
        syncFilterParams({ search, category, brand, minPrice: nextMinPrice, maxPrice: nextMaxPrice });
    };

    const clearFilters = () => {
        resetPagination();
        setSearch('');
        setCategory('');
        setBrand('');
        setBrandSearch('');
        setMinPrice('');
        setMaxPrice('');
        setDraftMinPrice(Number(priceBounds.min) || 0);
        setDraftMaxPrice(Number(priceBounds.max) || 0);
        setSearchParams(new URLSearchParams(), { replace: true });
    };

    const goToPage = (page) => {
        if (page < 1 || page > totalPages || page === currentPage || loading) return;
        requestInFlightRef.current = true;
        setItems([]);
        setCurrentPage(page);
        const params = new URLSearchParams(searchParams);
        if (page === 1) params.delete('page');
        else params.set('page', String(page));
        setSearchParams(params, { replace: true });
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    };

    const filterSidebar = (
        <div className="divide-y divide-[#e1e8e2]">
            <section className="px-4 py-4">
                <h2 className="mb-3 text-sm font-extrabold uppercase tracking-wide text-[#26372d]">Categories</h2>
                <div className="space-y-2.5">
                    {visibleCategories.map((item) => (
                        <label key={item.id} className="flex cursor-pointer items-center gap-3 text-sm text-[#29382e]">
                            <input
                                type="checkbox"
                                checked={category === item.id}
                                onChange={() => updateCategory(item.id)}
                                className="h-4 w-4 shrink-0 accent-[#168344]"
                            />
                            <span className="min-w-0 flex-1 truncate">{item.name}</span>
                            <span className="shrink-0 text-[#77857b]">{Number(item.count).toLocaleString('en-IN')}</span>
                        </label>
                    ))}
                </div>
                {categoryOptions.length > INITIAL_CATEGORY_COUNT && (
                    <button
                        type="button"
                        onClick={() => setShowAllCategories((shown) => !shown)}
                        className="mt-3 text-sm font-semibold text-[#247341] hover:text-[#174b2d]"
                    >
                        {showAllCategories ? 'Show less' : 'Show more'}
                    </button>
                )}
            </section>

            <section className="px-4 py-4">
                <h2 className="mb-4 text-sm font-extrabold uppercase tracking-wide text-[#26372d]">Price</h2>
                <div className="space-y-3">
                    <label className="block text-xs font-medium text-[#66766b]">
                        Minimum price: ₹{Number(draftMinPrice).toLocaleString('en-IN')}
                        <input
                            type="range"
                            aria-label="Minimum price"
                            min={priceBounds.min}
                            max={priceBounds.max}
                            value={draftMinPrice}
                            onChange={(event) => {
                                const value = Number(event.target.value);
                                setDraftMinPrice(Math.min(value, Number(draftMaxPrice)));
                            }}
                            onPointerUp={applyPriceRange}
                            onKeyUp={applyPriceRange}
                            className="mt-2 block h-2 w-full cursor-pointer accent-[#168344]"
                        />
                    </label>
                    <label className="block text-xs font-medium text-[#66766b]">
                        Maximum price: ₹{Number(draftMaxPrice).toLocaleString('en-IN')}
                        <input
                            type="range"
                            aria-label="Maximum price"
                            min={priceBounds.min}
                            max={priceBounds.max}
                            value={draftMaxPrice}
                            onChange={(event) => {
                                const value = Number(event.target.value);
                                setDraftMaxPrice(Math.max(value, Number(draftMinPrice)));
                            }}
                            onPointerUp={applyPriceRange}
                            onKeyUp={applyPriceRange}
                            className="mt-2 block h-2 w-full cursor-pointer accent-[#168344]"
                        />
                    </label>
                    <div className="flex items-center justify-between text-xs font-semibold text-[#34463a]">
                        <span>₹{Number(priceBounds.min).toLocaleString('en-IN')}</span>
                        <span>₹{Number(priceBounds.max).toLocaleString('en-IN')}+</span>
                    </div>
                </div>
                <div className="mt-4 space-y-2">
                    {[
                        { label: 'Under ₹500', min: Number(priceBounds.min), max: 499 },
                        { label: '₹500 – ₹1,000', min: 500, max: 1000 },
                        { label: '₹1,000 – ₹2,500', min: 1000, max: 2500 },
                        { label: '₹2,500 – ₹5,000', min: 2500, max: 5000 },
                        { label: 'Over ₹5,000', min: 5000, max: Number(priceBounds.max) },
                    ].map((preset) => {
                        const low = Math.max(Number(priceBounds.min), preset.min);
                        const high = Math.min(Number(priceBounds.max), preset.max);
                        return (
                            <button
                                key={preset.label}
                                type="button"
                                disabled={low > high}
                                onClick={() => choosePricePreset(low, high)}
                                className="block w-full rounded-md px-1 py-1 text-left text-sm text-[#34463a] hover:bg-[#f1f7f1] hover:text-[#176738] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                {preset.label}
                            </button>
                        );
                    })}
                </div>
            </section>

            <section className="px-4 py-4">
                <h2 className="mb-3 text-sm font-extrabold uppercase tracking-wide text-[#26372d]">Brand</h2>
                <label className="relative block">
                    <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#75847a]" />
                    <input
                        value={brandSearch}
                        onChange={(event) => setBrandSearch(event.target.value)}
                        placeholder={`Search ${filterOptions.brands.length} brands`}
                        aria-label="Search brands"
                        className="w-full rounded-lg border border-[#dce5dc] bg-white py-2 pl-9 pr-3 text-sm text-[#26372d] outline-none placeholder:text-[#89968d] focus:border-[#73a97a] focus:ring-2 focus:ring-[#2a8b4b]/15"
                    />
                </label>
                <div className="mt-3 space-y-2 pr-1">
                    {visibleBrands.map((item) => (
                        <label key={item.name} className="flex cursor-pointer items-center gap-3 text-sm text-[#29382e]">
                            <input
                                type="checkbox"
                                checked={brand === item.name}
                                onChange={() => updateBrand(item.name)}
                                className="h-4 w-4 shrink-0 accent-[#168344]"
                            />
                            <span className="min-w-0 flex-1 truncate">{item.name}</span>
                            <span className="shrink-0 text-[#77857b]">{Number(item.count).toLocaleString('en-IN')}</span>
                        </label>
                    ))}
                    {!visibleBrands.length && <p className="py-2 text-sm text-[#77857b]">No brands found.</p>}
                </div>
                {matchingBrands.length > INITIAL_BRAND_COUNT && (
                    <button
                        type="button"
                        onClick={() => setShowAllBrands((shown) => !shown)}
                        className="mt-3 text-sm font-semibold text-[#247341] hover:text-[#174b2d]"
                    >
                        {showAllBrands ? 'Show less' : 'Show more'}
                    </button>
                )}
            </section>
        </div>
    );

    return (
        <main className="bg-[#fbfcf8] py-10 sm:py-14 lg:py-[76px]">
            <div className="mx-auto w-[min(1410px,calc(100%-32px))] sm:w-[min(1410px,calc(100%-48px))]">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#669d32]">Discover our range</p>
                <h1 className="mt-3 text-[clamp(2rem,4vw,2.875rem)] font-extrabold leading-tight tracking-[-0.04em] text-[#14231b]">
                    Product catalogue
                </h1>
                <p className="mt-3 max-w-2xl text-base leading-7 text-[#68766c]">
                    Browse our range and contact our team for product specifications, availability and recommendations.
                </p>

                {filterError && (
                    <p role="alert" className="mt-3 text-sm text-red-700">{filterError}</p>
                )}

                <div className="mt-6 lg:grid lg:grid-cols-[270px_minmax(0,1fr)] lg:items-start lg:gap-6">
                    <div className="mb-5 overflow-hidden rounded-xl border border-[#dfe7df] bg-white lg:sticky lg:top-5 lg:mb-0 lg:max-h-[calc(100vh-2.5rem)] lg:overflow-y-auto">
                        <button
                            type="button"
                            aria-expanded={showMobileFilters}
                            onClick={() => setShowMobileFilters((shown) => !shown)}
                            className="flex w-full items-center justify-between px-4 py-3.5 text-left text-lg font-bold text-[#23372b] lg:hidden"
                        >
                            <span className="inline-flex items-center gap-2"><Filter size={18} /> Filters{activeFilterCount ? ` (${activeFilterCount})` : ''}</span>
                            <ChevronDown size={18} className={`transition-transform ${showMobileFilters ? 'rotate-180' : ''}`} />
                        </button>
                        <div className={`${showMobileFilters ? 'block' : 'hidden'} lg:block`}>
                            <div className="hidden items-center justify-between border-b border-[#e1e8e2] px-4 py-3.5 lg:flex">
                                <h2 className="text-lg font-bold text-[#23372b]">Filters</h2>
                                {activeFilterCount > 0 && (
                                    <button type="button" onClick={clearFilters} aria-label="Clear all filters" className="text-sm font-semibold text-[#247341] hover:underline">
                                        Clear
                                    </button>
                                )}
                            </div>
                            {filterSidebar}
                        </div>
                    </div>

                    <section aria-label="Product results" className="min-w-0">
                        <div className="flex min-h-8 flex-wrap items-center justify-between gap-2">
                            <p className="text-sm text-[#68766c]" aria-live="polite">
                                {loading && items.length === 0
                                    ? 'Loading products...'
                                    : <>Showing <strong className="text-[#24352a]">{items.length}</strong> of <strong className="text-[#24352a]">{totalProducts.toLocaleString('en-IN')}</strong> products</>}
                            </p>
                            {activeFilterCount > 0 && (
                                <button type="button" onClick={clearFilters} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#247341] hover:underline">
                                    <RotateCcw size={15} /> Clear filters
                                </button>
                            )}
                        </div>

                        {loading && items.length === 0 ? (
                            <div className="flex min-h-72 flex-col items-center justify-center">
                                <RefreshCw size={30} className="animate-spin text-green-700" />
                                <p className="mt-3 text-sm text-[#68766c]">Loading products...</p>
                            </div>
                        ) : items.length > 0 ? (
                            <>
                                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 min-[1100px]:grid-cols-3">
                                    {items.map((product) => (
                                        <ProductCard key={product._id} product={product} />
                                    ))}
                                </div>

                                {loadError && (
                                    <div className="mt-8 text-center">
                                        <p role="alert" className="mb-3 text-sm text-red-700">{loadError}</p>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                requestInFlightRef.current = true;
                                                setRetryCount((count) => count + 1);
                                            }}
                                            className="rounded-full border border-[#cbd8cc] px-5 py-3 font-bold text-[#075b35] hover:bg-[#f1f7f1]"
                                        >
                                            Retry loading products
                                        </button>
                                    </div>
                                )}

                                {totalPages > 1 && !loadError && (
                                    <nav aria-label="Product pagination" className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#e1e8e2] bg-white px-4 py-4 shadow-sm sm:px-5">
                                        <p className="m-0 text-sm text-[#526258]">
                                            Page <strong className="text-[#24352a]">{currentPage}</strong> of{' '}
                                            <strong className="text-[#24352a]">{totalPages.toLocaleString('en-IN')}</strong>
                                        </p>
                                        <div className="flex flex-wrap items-center justify-center gap-1">
                                            {currentPage > 1 && (
                                                <button
                                                    type="button"
                                                    onClick={() => goToPage(currentPage - 1)}
                                                    disabled={loading}
                                                    className="rounded-lg px-3 py-2 text-sm font-semibold text-[#247341] hover:bg-[#f1f7f1] disabled:opacity-50"
                                                >
                                                    Previous
                                                </button>
                                            )}
                                            {getVisiblePages(currentPage, totalPages).map((page, index) => (
                                                page === 'ellipsis' ? (
                                                    <span key={`ellipsis-${index}`} aria-hidden="true" className="px-2 text-[#748178]">…</span>
                                                ) : (
                                                    <button
                                                        key={page}
                                                        type="button"
                                                        aria-label={`Go to page ${page}`}
                                                        aria-current={currentPage === page ? 'page' : undefined}
                                                        disabled={loading || currentPage === page}
                                                        onClick={() => goToPage(page)}
                                                        className={`min-w-10 rounded-lg px-3 py-2 text-sm font-bold transition ${
                                                            currentPage === page
                                                                ? 'bg-[#087c3c] text-white'
                                                                : 'text-[#24352a] hover:bg-[#edf5ed] disabled:cursor-default'
                                                        }`}
                                                    >
                                                        {page.toLocaleString('en-IN')}
                                                    </button>
                                                )
                                            ))}
                                            <button
                                                type="button"
                                                onClick={() => goToPage(currentPage + 1)}
                                                disabled={loading || currentPage >= totalPages}
                                                className="rounded-lg px-3 py-2 text-sm font-semibold text-[#087c3c] hover:bg-[#f1f7f1] disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                Next <span aria-hidden="true">›</span>
                                            </button>
                                        </div>
                                    </nav>
                                )}
                            </>
                        ) : (
                            <div className="mt-6 rounded-2xl border border-[#e8eee7] bg-white px-6 py-12 text-center shadow-[0_10px_35px_rgb(16_56_29_/_5%)]">
                                <Search size={35} className="mx-auto text-[#9aa69c]" />
                                <h2 className="mt-4 text-xl font-bold text-[#14231b]">No products found</h2>
                                <p className="mt-2 text-[#68766c]">Try another search or adjust your filters.</p>
                                {(search || activeFilterCount > 0) && (
                                    <button type="button" onClick={clearFilters} className="mt-5 rounded-full bg-[#075b35] px-5 py-3 font-bold text-white hover:bg-[#064629]">
                                        Clear filters
                                    </button>
                                )}
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </main>
    );
}
