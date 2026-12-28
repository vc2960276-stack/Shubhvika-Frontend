import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../services/api.js';

const blank = {
  name: '',
  category: 'Insecticides',
  shortDescription: '',
  description: '',
  price: 0,
  stock: 0,
  images: [],
  featured: false,
};

export default function ProductForm({ mode = 'create' }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(blank);
  const [loading, setLoading] = useState(mode === 'edit');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [loadError, setLoadError] = useState('');
  const [loadAttempt, setLoadAttempt] = useState(0);

  useEffect(() => {
    if (mode !== 'edit') return undefined;

    let active = true;
    setLoading(true);
    setLoadError('');
    (async () => {
      try {
        const response = await api.get(`/products/${id}`);
        const product = response.data?.item || response.data?.product || response.data;
        if (active) setForm({ ...blank, ...product, images: product.images || [] });
      } catch (error) {
        if (active) {
          setLoadError(error.response?.data?.message || 'Unable to load product.');
        }
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [id, mode, loadAttempt]);

  const change = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const uploadImages = async (event) => {
    const files = Array.from(event.currentTarget.files || []);
    event.currentTarget.value = '';
    if (!files.length) return;

    const data = new FormData();
    files.forEach((file) => data.append('images', file));
    setUploading(true);
    setMessage('');

    try {
      const response = await api.post('/products/images', data);
      setForm((current) => ({
        ...current,
        images: [...(current.images || []), ...response.data.images],
      }));
    } catch (error) {
      setMessage(error.response?.data?.message || 'Could not upload product images.');
    } finally {
      setUploading(false);
    }
  };

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage('');

    try {
      if (mode === 'edit') {
        await api.put(`/products/${id}`, form);
      } else {
        await api.post('/products', form);
      }
      navigate('/admin/products', {
        state: {
          message: mode === 'edit'
            ? 'Product updated successfully.'
            : 'Product created successfully.',
        },
      });
    } catch (error) {
      setMessage(error.response?.data?.message || 'Could not save product.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="p-8 text-center">Loading product...</p>;

  if (mode === 'edit' && loadError) {
    return (
      <main className="min-w-0">
        <h1 className="text-3xl font-extrabold">Edit Product</h1>
        <p role="alert" className="mt-4 rounded-lg bg-red-50 p-4 text-sm text-red-700">
          Could not load this product: {loadError}. No changes have been saved.
          If the API was just updated, restart the backend and try again.
        </p>
        <div className="mt-5 flex gap-3">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setLoadAttempt((attempt) => attempt + 1)}
          >
            Retry
          </button>
          <Link to="/admin/products" className="btn btn-outline">Back to Products</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold">
            {mode === 'edit' ? 'Edit Product' : 'Add Product'}
          </h1>
          <p className="muted mt-2">
            {mode === 'edit' ? 'Update product information.' : 'Enter the details for your new product.'}
          </p>
        </div>
        <Link to="/admin/products" className="btn btn-outline">Back to Products</Link>
      </div>

      {message && (
        <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {message}
        </p>
      )}

      <form onSubmit={submit} className="card mt-6 grid gap-4 p-6 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold">
          Product name
          <input
            required
            className="field"
            value={form.name || ''}
            onChange={(event) => change('name', event.target.value)}
            placeholder="Product name"
          />
        </label>

        <label className="grid gap-2 text-sm font-semibold">
          Category
          <select
            className="field"
            value={form.category || 'Insecticides'}
            onChange={(event) => change('category', event.target.value)}
          >
            {['Insecticides', 'Herbicides', 'Fungicides', 'Plant Growth Regulators', 'Others']
              .map((category) => <option key={category}>{category}</option>)}
          </select>
        </label>

        <label className="grid gap-2 text-sm font-semibold">
          Short description
          <input
            className="field"
            value={form.shortDescription || ''}
            onChange={(event) => change('shortDescription', event.target.value)}
            placeholder="Short description"
          />
        </label>

        <div className="grid gap-3 text-sm font-semibold">
          Product photos
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            multiple
            onChange={uploadImages}
            disabled={uploading}
            className="field file:mr-3 file:rounded-lg file:border-0 file:bg-green-50 file:px-3 file:py-2 file:font-semibold file:text-forest"
          />
          <span className="muted font-normal">
            Select up to 8 photos at once (JPEG, PNG, WebP, or GIF; maximum 5 MB each).
            The first photo is the main product image.
          </span>
          {uploading && <span className="text-forest">Uploading photos...</span>}
          {!!form.images?.length && (
            <div className="flex flex-wrap gap-3">
              {form.images.map((image, index) => (
                <div key={`${image}-${index}`} className="relative h-20 w-20 overflow-hidden rounded-lg border border-gray-200 bg-white">
                  <img src={image} alt={`Product photo ${index + 1}`} className="h-full w-full object-contain" />
                  <button
                    type="button"
                    aria-label={`Remove product photo ${index + 1}`}
                    onClick={() => change(
                      'images',
                      form.images.filter((_, imageIndex) => imageIndex !== index),
                    )}
                    className="absolute right-1 top-1 grid h-5 w-5 place-items-center rounded-full bg-white text-sm text-red-600 shadow"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
          <label className="grid gap-2 font-semibold">
            Or add image URLs
          <textarea
            rows="3"
            className="field"
            value={(form.images || []).join('\n')}
            onChange={(event) => change(
              'images',
              event.target.value.split(/[\n,]+/).map((image) => image.trim()).filter(Boolean),
            )}
            placeholder={'Add one image URL per line\nhttps://example.com/front.jpg\nhttps://example.com/back.jpg'}
          />
          </label>
        </div>

        <label className="grid gap-2 text-sm font-semibold">
          Price (INR)
          <input
            type="number"
            min="0"
            className="field"
            value={form.price ?? 0}
            onChange={(event) => change('price', Number(event.target.value))}
          />
        </label>

        <label className="grid gap-2 text-sm font-semibold">
          Stock
          <input
            type="number"
            min="0"
            className="field"
            value={form.stock ?? 0}
            onChange={(event) => change('stock', Number(event.target.value))}
          />
        </label>

        <label className="grid gap-2 text-sm font-semibold md:col-span-2">
          Full description
          <textarea
            rows="5"
            className="field"
            value={form.description || ''}
            onChange={(event) => change('description', event.target.value)}
            placeholder="Full product description"
          />
        </label>

        <label className="flex items-center gap-2 text-sm md:col-span-2">
          <input
            type="checkbox"
            checked={Boolean(form.featured)}
            onChange={(event) => change('featured', event.target.checked)}
          />
          Featured product
        </label>

        <div className="flex gap-3 md:col-span-2">
          <button disabled={saving || uploading} className="btn btn-primary disabled:opacity-50">
            {uploading ? 'Uploading photos...' : saving ? 'Saving...' : mode === 'edit' ? 'Update Product' : 'Create Product'}
          </button>
          <Link to="/admin/products" className="btn btn-outline">Cancel</Link>
        </div>
      </form>
    </main>
  );
}
