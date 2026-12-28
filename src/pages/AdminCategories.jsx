
import { useEffect, useState } from 'react';
import {
  Trash2,
  RefreshCw,
  Plus,
  Layers,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import api from '../services/api';

const emptyCategory = {
  name: '',
  description: '',
  image: '',
};

const emptySubcategory = {
  category: '',
  name: '',
  description: '',
  image: '',
};

const PAGE_SIZE = 5;

// ================= PAGINATION COMPONENT =================

function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const getPages = () => {
    const pages = [];

    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    pages.push(1);

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    if (start > 2) {
      pages.push('left-ellipsis');
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (end < totalPages - 1) {
      pages.push('right-ellipsis');
    }

    pages.push(totalPages);

    return pages;
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t mt-5 pt-4">

      {/* Page Information */}
      <p className="text-sm text-gray-500 whitespace-nowrap">
        Page{' '}
        <span className="font-semibold text-gray-800">
          {currentPage}
        </span>
        {' '}of{' '}
        <span className="font-semibold text-gray-800">
          {totalPages}
        </span>
      </p>

      {/* Pagination Buttons */}
      <div className="flex items-center gap-1.5 flex-wrap">

        {/* Previous */}
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="w-10 h-10 flex items-center justify-center border border-gray-200 rounded-lg
          text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ChevronLeft size={18} />
        </button>

        {/* Page Numbers */}
        {getPages().map((page) => {
          if (typeof page !== 'number') {
            return (
              <span
                key={page}
                className="w-7 text-center text-gray-400 select-none"
              >
                ...
              </span>
            );
          }

          return (
            <button
              type="button"
              key={page}
              onClick={() => onPageChange(page)}
              className={`min-w-10 h-10 px-3 rounded-lg border text-sm font-semibold transition-all ${currentPage === page
                  ? 'bg-green-700 text-white border-green-700'
                  : 'bg-white text-gray-700 border-gray-200 hover:bg-green-50 hover:border-green-300'
                }`}
            >
              {page}
            </button>
          );
        })}

        {/* Next */}
        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="w-10 h-10 flex items-center justify-center border border-gray-200 rounded-lg
          text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ChevronRight size={18} />
        </button>

      </div>
    </div>
  );
}

// ================= MAIN COMPONENT =================

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);

  const [categoryForm, setCategoryForm] = useState(emptyCategory);
  const [subcategoryForm, setSubcategoryForm] = useState(emptySubcategory);

  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const [categoryPage, setCategoryPage] = useState(1);
  const [subcategoryPage, setSubcategoryPage] = useState(1);

  // ================= LOAD DATA =================

  const load = async () => {
    setBusy(true);

    try {
      const [c, s] = await Promise.all([
        api.get('/categories?all=true'),
        api.get('/subcategories?all=true'),
      ]);

      setCategories(c.data.items || []);
      setSubcategories(s.data.items || []);

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        'Unable to load categories. Check backend/API.'
      );
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // ================= PAGINATION CALCULATIONS =================

  const categoryTotalPages = Math.ceil(categories.length / PAGE_SIZE);
  const subcategoryTotalPages = Math.ceil(subcategories.length / PAGE_SIZE);

  // Keep current pages valid after deleting records
  const safeCategoryPage = Math.min(
    categoryPage,
    Math.max(1, categoryTotalPages)
  );

  const safeSubcategoryPage = Math.min(
    subcategoryPage,
    Math.max(1, subcategoryTotalPages)
  );

  const paginatedCategories = categories.slice(
    (safeCategoryPage - 1) * PAGE_SIZE,
    safeCategoryPage * PAGE_SIZE
  );

  const paginatedSubcategories = subcategories.slice(
    (safeSubcategoryPage - 1) * PAGE_SIZE,
    safeSubcategoryPage * PAGE_SIZE
  );

  // ================= ADD CATEGORY =================

  const addCategory = async (e) => {
    e.preventDefault();

    try {
      await api.post('/categories', categoryForm);

      setCategoryForm(emptyCategory);
      setCategoryPage(1);
      setMessage('Category created successfully.');

      await load();

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        'Could not create category.'
      );
    }
  };

  // ================= ADD SUBCATEGORY =================

  const addSubcategory = async (e) => {
    e.preventDefault();

    try {
      await api.post('/subcategories', subcategoryForm);

      setSubcategoryForm(emptySubcategory);
      setSubcategoryPage(1);
      setMessage('Subcategory created successfully.');

      await load();

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        'Could not create subcategory.'
      );
    }
  };

  // ================= DELETE CATEGORY =================

  const removeCategory = async (id) => {
    if (
      !window.confirm(
        'Delete this category? It must not contain subcategories.'
      )
    ) return;

    try {
      await api.delete(`/categories/${id}`);

      setMessage('Category deleted successfully.');

      await load();

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        'Could not delete category.'
      );
    }
  };

  // ================= DELETE SUBCATEGORY =================

  const removeSubcategory = async (id) => {
    if (!window.confirm('Delete this subcategory?')) return;

    try {
      await api.delete(`/subcategories/${id}`);

      setMessage('Subcategory deleted successfully.');

      await load();

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        'Could not delete subcategory.'
      );
    }
  };

  // ================= REFRESH =================

  const refreshData = async () => {
    setMessage('');
    await load();
  };

  // ================= UI =================

  return (
    <main>

      {/* HEADER */}

      <div className="flex flex-wrap items-center justify-between gap-3">

        <div>
          <h1 className="text-3xl font-extrabold">
            Categories & Subcategories
          </h1>

          <p className="muted mt-2">
            Manage your agricultural catalogue structure.
          </p>
        </div>

        <button
          type="button"
          onClick={refreshData}
          disabled={busy}
          className="btn btn-outline"
        >
          <RefreshCw
            size={16}
            className={busy ? 'animate-spin' : ''}
          />
          Refresh
        </button>

      </div>

      {/* MESSAGE */}

      {message && (
        <div className="mt-4 rounded-lg bg-green-50 border border-green-100 p-3 text-sm text-green-800 flex justify-between gap-3">
          <span>{message}</span>

          <button
            type="button"
            onClick={() => setMessage('')}
            className="font-bold text-lg"
          >
            ×
          </button>
        </div>
      )}

      {/* ================= FORMS ================= */}

      <div className="grid xl:grid-cols-2 gap-5 mt-6">

        {/* CATEGORY FORM */}

        <form
          onSubmit={addCategory}
          className="card p-5 grid gap-3"
        >
          <h2 className="font-bold text-lg flex items-center gap-2">
            <Layers size={19} />
            Add main category
          </h2>

          <input
            className="field"
            required
            placeholder="e.g. Vegetable Seeds"
            value={categoryForm.name}
            onChange={(e) =>
              setCategoryForm({
                ...categoryForm,
                name: e.target.value,
              })
            }
          />

          <input
            className="field"
            placeholder="Description (optional)"
            value={categoryForm.description}
            onChange={(e) =>
              setCategoryForm({
                ...categoryForm,
                description: e.target.value,
              })
            }
          />

          <input
            className="field"
            placeholder="Image URL (optional)"
            value={categoryForm.image}
            onChange={(e) =>
              setCategoryForm({
                ...categoryForm,
                image: e.target.value,
              })
            }
          />

          <button
            type="submit"
            disabled={busy}
            className="btn btn-primary"
          >
            <Plus size={16} />
            Create category
          </button>
        </form>

        {/* SUBCATEGORY FORM */}

        <form
          onSubmit={addSubcategory}
          className="card p-5 grid gap-3"
        >
          <h2 className="font-bold text-lg flex items-center gap-2">
            <Plus size={19} />
            Add subcategory
          </h2>

          <select
            className="field"
            required
            value={subcategoryForm.category}
            onChange={(e) =>
              setSubcategoryForm({
                ...subcategoryForm,
                category: e.target.value,
              })
            }
          >
            <option value="">Select main category</option>

            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>

          <input
            className="field"
            required
            placeholder="e.g. Pumpkin Seeds"
            value={subcategoryForm.name}
            onChange={(e) =>
              setSubcategoryForm({
                ...subcategoryForm,
                name: e.target.value,
              })
            }
          />

          <input
            className="field"
            placeholder="Description (optional)"
            value={subcategoryForm.description}
            onChange={(e) =>
              setSubcategoryForm({
                ...subcategoryForm,
                description: e.target.value,
              })
            }
          />

          <input
            className="field"
            placeholder="Image URL (optional)"
            value={subcategoryForm.image}
            onChange={(e) =>
              setSubcategoryForm({
                ...subcategoryForm,
                image: e.target.value,
              })
            }
          />

          <button
            type="submit"
            disabled={!categories.length || busy}
            className="btn btn-primary"
          >
            <Plus size={16} />
            Create subcategory
          </button>
        </form>

      </div>

      {/* ================= MAIN CATEGORIES ================= */}

      <section className="card p-5 mt-6">

        <div className="flex flex-wrap justify-between items-center gap-2">

          <div>
            <h2 className="font-bold text-xl">
              Main categories ({categories.length})
            </h2>

            <p className="text-xs text-gray-500 mt-1">
              Showing {paginatedCategories.length} of {categories.length} categories
            </p>
          </div>

        </div>

        {busy ? (
          <p className="muted py-6">Loading...</p>
        ) : (
          <>
            <div className="mt-4 grid md:grid-cols-2 gap-3">

              {paginatedCategories.map((c) => (
                <div
                  key={c._id}
                  className="border rounded-xl p-4 flex items-start justify-between gap-3 hover:shadow-sm transition"
                >

                  <div className="min-w-0">

                    <b>{c.name}</b>

                    <p className="text-sm muted mt-1">
                      {c.description || c.slug}
                    </p>

                    <span className="text-xs text-green-700">
                      {
                        subcategories.filter(
                          (s) =>
                            (s.category?._id || s.category) === c._id
                        ).length
                      } subcategories
                    </span>

                  </div>

                  <button
                    type="button"
                    title="Delete category"
                    onClick={() => removeCategory(c._id)}
                    className="text-red-500 p-2 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 size={17} />
                  </button>

                </div>
              ))}

              {!categories.length && (
                <p className="muted py-6">
                  No categories found.
                </p>
              )}

            </div>

            {/* CATEGORY PAGINATION */}

            <Pagination
              currentPage={safeCategoryPage}
              totalPages={categoryTotalPages}
              onPageChange={setCategoryPage}
            />

          </>
        )}

      </section>

      {/* ================= SUBCATEGORIES ================= */}

      <section className="card p-5 mt-6 overflow-x-auto">

        <div>
          <h2 className="font-bold text-xl">
            Subcategories ({subcategories.length})
          </h2>

          <p className="text-xs text-gray-500 mt-1">
            Showing {paginatedSubcategories.length} of {subcategories.length} subcategories
          </p>
        </div>

        {busy ? (
          <p className="muted py-6">Loading...</p>
        ) : (
          <>

            <table className="w-full text-sm mt-4 min-w-[560px]">

              <thead className="bg-green-50">
                <tr>
                  <th className="p-3 text-left">
                    Subcategory
                  </th>

                  <th className="p-3 text-left">
                    Main category
                  </th>

                  <th className="p-3 text-right">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>

                {paginatedSubcategories.map((s) => (
                  <tr
                    key={s._id}
                    className="border-t hover:bg-gray-50"
                  >

                    <td className="p-3 font-semibold">
                      {s.name}
                    </td>

                    <td className="p-3">
                      {s.category?.name || '—'}
                    </td>

                    <td className="p-3 text-right">
                      <button
                        type="button"
                        onClick={() => removeSubcategory(s._id)}
                        className="text-red-500 hover:bg-red-50 rounded-lg p-2"
                        title="Delete subcategory"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>

                  </tr>
                ))}

                {!subcategories.length && (
                  <tr>
                    <td
                      colSpan="3"
                      className="text-center py-6 muted"
                    >
                      No subcategories found.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

            {/* SUBCATEGORY PAGINATION */}

            <Pagination
              currentPage={safeSubcategoryPage}
              totalPages={subcategoryTotalPages}
              onPageChange={setSubcategoryPage}
            />

          </>
        )}

      </section>

    </main>
  );
}
