import { useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  Headphones,
  Heart,
  IndianRupee,
  LockKeyhole,
  MapPin,
  Minus,
  Plus,
  ShoppingCart,
  ShieldCheck,
  Trash2,
  Truck,
  Zap,
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/ProductCard';

const WISHLIST_KEY = 'samriddhi-wishlist';
const CART_KEY = 'se_cart';

function readCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    return Array.isArray(savedCart) ? savedCart : [];
  } catch (error) {
    console.error('Could not read cart:', error);
    return [];
  }
}

export function ProductDetail() {
  const { id } = useParams();
  const location = useLocation();
  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [error, setError] = useState('');
  const [addedToCart, setAddedToCart] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [pincode, setPincode] = useState('');
  const [deliveryMessage, setDeliveryMessage] = useState('');
  const navigate = useNavigate();
  const catalogueUrl = location.state?.catalogueUrl || '/products';

  useEffect(() => {
    if (!addedToCart) return undefined;

    const timeout = window.setTimeout(() => setAddedToCart(false), 2200);
    return () => window.clearTimeout(timeout);
  }, [addedToCart]);

  useEffect(() => {
    let active = true;

    api.get(`/products/${id}`)
      .then((response) => {
        if (active) {
          setProduct(response.data.item);
          setActiveImage(0);
          setQuantity(1);
          setError('');
        }
      })
      .catch(() => {
        if (active) setError('Product not found');
      });

    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    if (!product) return undefined;
    const updateWishlistState = () => {
      try {
        const wishlist = JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]');
        setIsWishlisted(Array.isArray(wishlist) && wishlist.some(
          (item) => String(item._id || item.id) === String(product._id)
        ));
      } catch (wishlistError) {
        console.error('Could not read wishlist:', wishlistError);
        setIsWishlisted(false);
      }
    };

    updateWishlistState();
    window.addEventListener('storage', updateWishlistState);
    window.addEventListener('samriddhi-wishlist-updated', updateWishlistState);
    return () => {
      window.removeEventListener('storage', updateWishlistState);
      window.removeEventListener('samriddhi-wishlist-updated', updateWishlistState);
    };
  }, [product]);

  const addToCart = () => {
    try {
      const savedCart = JSON.parse(localStorage.getItem('se_cart') || '[]');
      const cart = Array.isArray(savedCart) ? savedCart : [];
      const existingItem = cart.find((item) => item.product === product._id);

      if (existingItem) {
        existingItem.quantity = Math.min(
          Number(product.stock) || quantity,
          (Number(existingItem.quantity) || 0) + quantity
        );
      } else {
        cart.push({
          product: product._id,
          name: product.name,
          price: product.price,
          image: product.images?.[0] || '',
          quantity,
        });
      }

      localStorage.setItem('se_cart', JSON.stringify(cart));
      window.dispatchEvent(new Event('se-cart-updated'));
      setAddedToCart(true);
    } catch (cartError) {
      console.error('Could not add product to cart:', cartError);
      setError('Unable to add this product to your cart. Please try again.');
    }
  };

  const toggleWishlist = () => {
    try {
      const savedWishlist = JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]');
      const wishlist = Array.isArray(savedWishlist) ? savedWishlist : [];
      const exists = wishlist.some(
        (item) => String(item._id || item.id) === String(product._id)
      );
      const updatedWishlist = exists
        ? wishlist.filter((item) => String(item._id || item.id) !== String(product._id))
        : [...wishlist, product];
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(updatedWishlist));
      setIsWishlisted(!exists);
      window.dispatchEvent(new Event('samriddhi-wishlist-updated'));
    } catch (wishlistError) {
      console.error('Could not update wishlist:', wishlistError);
      setError('Unable to update your wishlist. Please try again.');
    }
  };

  const checkDelivery = (event) => {
    event.preventDefault();
    if (!/^\d{6}$/.test(pincode)) {
      setDeliveryMessage('Enter a valid 6-digit PIN code.');
      return;
    }
    setDeliveryMessage('Delivery availability for this PIN code will be confirmed at checkout.');
  };

  if (!product) {
    return (
      <main className="section bg-[#f7faf6] text-[#23352a]">
        <div className="container">
          <p role={error ? 'alert' : 'status'} className={`mt-3 ${error ? 'text-[#a33b35]' : 'text-[#718076]'}`}>
            {error || 'Loading product...'}
          </p>
        </div>
      </main>
    );
  }

  const images = Array.isArray(product.images)
    ? product.images.filter((image) => typeof image === 'string' && image.trim())
    : [];
  const selectedImage = images[activeImage] || images[0];
  const specifications = (product.specifications || []).filter(
    (item) => item.label && item.value && item.label.trim().toLowerCase() !== 'source'
  );
  const brand = specifications.find((item) => item.label.trim().toLowerCase() === 'brand')?.value;
  const packSize = specifications.find(
    (item) => item.label.trim().toLowerCase().replace(/\s+/g, '') === 'packsize'
  )?.value;
  const compareAtPrice = Number(product.compareAtPrice) || 0;
  const discount = compareAtPrice > Number(product.price)
    ? Math.round((1 - Number(product.price) / compareAtPrice) * 100)
    : 0;

  return (
    <main className="section bg-[#f7faf6] text-[#23352a]">
      <div className="container">
        <nav className="mb-4 flex items-center gap-[0.65rem] text-sm text-[#718076] sm:mb-6" aria-label="Breadcrumb">
          <Link to={catalogueUrl} aria-label="Back to products" className="inline-flex items-center gap-1.5 font-semibold text-[#24633d] hover:text-[#174b2d]">
            <ArrowLeft size={16} /> Product catalogue
          </Link>
          <span aria-hidden="true">/</span>
          <span className="overflow-hidden text-ellipsis whitespace-nowrap">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-5 rounded-2xl border border-[#e6ede7] bg-white p-3 shadow-[0_12px_35px_rgb(25_65_39_/_6%)] sm:gap-7 sm:p-5 lg:gap-[clamp(2rem,5vw,4.5rem)] min-[901px]:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <section aria-label="Product images" className="flex min-w-0 flex-col-reverse gap-3 md:flex-row-reverse md:gap-4">
          {images.length > 1 && (
            <div className="flex w-full shrink-0 flex-row gap-2 overflow-x-auto md:w-[76px] md:flex-col md:gap-3 md:overflow-y-auto">
              {images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`View product image ${index + 1}`}
                  aria-pressed={activeImage === index}
                  className={`h-[62px] w-[62px] shrink-0 overflow-hidden rounded-xl border bg-white p-1.5 transition hover:border-[#347a49] hover:shadow-[0_0_0_2px_rgb(52_122_73_/_12%)] md:h-[76px] md:w-[76px] ${
                    activeImage === index ? 'border-[#347a49] shadow-[0_0_0_2px_rgb(52_122_73_/_12%)]' : 'border-[#e3e9e3]'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}

          <div className="grid min-h-[270px] min-w-0 flex-1 place-items-center overflow-hidden rounded-2xl border border-[#edf1ed] bg-[#fbfcfa] min-[601px]:min-h-[min(60vw,430px)] min-[901px]:min-h-[430px]">
            {selectedImage ? (
              <img
                src={selectedImage}
                alt={product.name}
                className="h-full min-h-[270px] w-full max-h-[590px] object-contain p-4 min-[601px]:min-h-[min(60vw,430px)] min-[601px]:p-8 min-[901px]:min-h-[430px]"
              />
            ) : (
              <span className="text-7xl text-forest">✳</span>
            )}
          </div>
        </section>

        <section className="min-w-0 py-1 min-[901px]:mx-auto min-[901px]:w-full min-[901px]:py-2">
          <h1 className="m-0 text-[clamp(1.6rem,2.6vw,2.25rem)] font-bold leading-tight tracking-[-0.035em] text-[#193923]">{product.name}</h1>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[0.84rem] text-[#627568]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#287044]"><BadgeCheck size={17} /> {brand ? `Brand: ${brand}` : 'Product details'}</span>
            <span className="inline-flex items-center gap-1.5">Sold by Shubhvika</span>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <strong className="text-[1.75rem] font-extrabold leading-none text-[#193923] sm:text-[2rem]">₹{Number(product.price || 0).toLocaleString('en-IN')}</strong>
            {discount > 0 && (
              <>
                <del className="text-base text-[#87938a]">₹{compareAtPrice.toLocaleString('en-IN')}</del>
                <span className="rounded-full bg-[#e9f5e9] px-2 py-1 text-xs font-bold text-[#26713e]">{discount}% off</span>
              </>
            )}
          </div>
          {packSize && <p className="mb-0 mt-1 text-sm text-[#77847a]">Price for one pack of {packSize}</p>}
          {packSize && <p className="mb-0 mt-5 text-[0.95rem] text-[#415447]"><strong>Pack size:</strong> {packSize}</p>}
          <p className={`mt-4 text-sm font-bold ${product.stock > 0 ? 'text-[#258044]' : 'text-[#a33b35]'}`}>
            {product.stock > 0 ? 'In stock' : 'Currently unavailable'}
          </p>

          <div className="mt-5 flex items-center gap-4 text-sm text-[#34493a]">
            <strong>Quantity</strong>
            <div className="inline-flex h-10 items-center overflow-hidden rounded-[0.65rem] border border-[#dfe7df]">
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
                onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                className="grid h-full w-[38px] place-items-center bg-[#f8faf8] text-[#28613a] hover:bg-[#eaf3eb] disabled:cursor-not-allowed disabled:text-[#a8b2aa]"
              >
                <Minus size={16} />
              </button>
              <output aria-live="polite" className="min-w-[38px] text-center font-bold">{quantity}</output>
              <button
                type="button"
                aria-label="Increase quantity"
                disabled={quantity >= Number(product.stock)}
                onClick={() => setQuantity((current) => Math.min(Number(product.stock), current + 1))}
                className="grid h-full w-[38px] place-items-center bg-[#f8faf8] text-[#28613a] hover:bg-[#eaf3eb] disabled:cursor-not-allowed disabled:text-[#a8b2aa]"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-2 sm:gap-3">
            <button
              disabled={!product.stock}
              onClick={addToCart}
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-transparent bg-[#22623a] px-2 py-2.5 text-sm font-bold text-white transition hover:bg-[#174b2d] disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-[50px] sm:gap-2"
            >
              {addedToCart ? <Check size={20} /> : <ShoppingCart size={20} />}
              {addedToCart ? 'Added to cart' : 'Add to cart'}
            </button>
            <button
              type="button"
              disabled={!product.stock}
              onClick={() => {
                addToCart();
                navigate('/cart');
              }}
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-[#22623a] bg-white px-2 py-2.5 text-sm font-bold text-[#22623a] transition hover:bg-[#f0f7f0] disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-[50px] sm:gap-2"
            >
              <Zap size={20} /> Buy now
            </button>
            <p aria-live="polite" className="sr-only">
              {addedToCart ? `${product.name} added to cart` : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={toggleWishlist}
            aria-pressed={isWishlisted}
            className={`mt-3 inline-flex items-center gap-2 py-1.5 text-sm font-semibold text-[#53665a] hover:text-[#b63c50] ${
              isWishlisted ? 'text-[#b63c50]' : ''
            }`}
          >
            <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
            {isWishlisted ? 'Saved to wishlist' : 'Wishlist'}
          </button>

          <form className="mt-5 border-t border-[#edf1ed] pt-5" onSubmit={checkDelivery}>
            <label htmlFor="delivery-pincode" className="mb-2 block text-sm font-bold text-[#34493a]">Delivery</label>
            <div className="flex min-h-[46px] items-center overflow-hidden rounded-[0.65rem] border border-[#dfe7df]">
              <span className="inline-flex items-center gap-1 px-3 text-xs text-[#718076]"><MapPin size={17} /> PIN</span>
              <input
                id="delivery-pincode"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={6}
                aria-describedby="delivery-pincode-message"
                aria-invalid={Boolean(deliveryMessage && !/^\d{6}$/.test(pincode))}
                className="w-full min-w-0 border-0 p-3 text-[#23352a] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#347a49] focus-visible:outline-offset-[-2px]"
                value={pincode}
                onChange={(event) => {
                  setPincode(event.target.value.replace(/\D/g, '').slice(0, 6));
                  setDeliveryMessage('');
                }}
                placeholder="Enter delivery PIN code"
              />
              <button type="submit" className="self-stretch bg-[#edf5ed] px-4 text-sm font-bold text-[#24633d] hover:bg-[#dcebdd]">Check</button>
            </div>
            <p id="delivery-pincode-message" aria-live="polite" className="mb-0 mt-2 min-h-5 text-xs text-[#718076]">
              {deliveryMessage || 'Enter your PIN code to check delivery information.'}
            </p>
          </form>

          {error && <p role="alert" className="mt-3 text-[#a33b35]">{error}</p>}
        </section>
      </div>

        <nav className="mt-7 flex gap-6 overflow-x-auto border-b border-[#dfe7df] px-1 sm:gap-8" aria-label="Product information">
          <a href="#product-description" className="shrink-0 border-b-2 border-transparent px-1 py-3 text-[0.94rem] font-semibold text-[#66776b] hover:border-[#347a49] hover:text-[#22623a] focus-visible:border-[#347a49] focus-visible:text-[#22623a]">Description</a>
          {specifications.length > 0 && <a href="#product-specifications" className="shrink-0 border-b-2 border-transparent px-1 py-3 text-[0.94rem] font-semibold text-[#66776b] hover:border-[#347a49] hover:text-[#22623a] focus-visible:border-[#347a49] focus-visible:text-[#22623a]">Specifications</a>}
        </nav>

        <div className="grid grid-cols-1 items-start gap-3 pt-6 sm:grid-cols-2 sm:gap-5">
          <section id="product-description" className="overflow-hidden rounded-2xl border border-[#e5ece5] bg-white">
            <h2 className="m-0 border-b border-[#e9eee9] px-5 py-4 text-[1.08rem] font-bold text-[#223b2a]">Description</h2>
            <div className="px-5 py-5 text-[0.93rem] leading-7 text-[#58685d]">
              <p className="m-0">{product.description || product.shortDescription || 'Contact our team for product details.'}</p>
            </div>
          </section>
          {specifications.length > 0 && (
            <section id="product-specifications" className="overflow-hidden rounded-2xl border border-[#e5ece5] bg-white">
              <h2 className="m-0 border-b border-[#e9eee9] px-5 py-4 text-[1.08rem] font-bold text-[#223b2a]">Specifications</h2>
              <dl className="m-0 px-5 py-1">
                {specifications.map((specification, index) => (
                  <div key={`${specification.label}-${index}`} className="grid grid-cols-[minmax(90px,0.75fr)_minmax(0,1.25fr)] gap-2 border-b border-[#edf1ed] py-3 text-sm last:border-b-0 sm:grid-cols-[minmax(100px,0.8fr)_minmax(0,1.2fr)] sm:gap-4">
                    <dt className="text-[#718076]">{specification.label}</dt>
                    <dd className="m-0 break-words font-semibold text-[#2f4535]">{specification.value}</dd>
                  </div>
                ))}
                {product.category && (
                  <div className="grid grid-cols-[minmax(90px,0.75fr)_minmax(0,1.25fr)] gap-2 border-b border-[#edf1ed] py-3 text-sm last:border-b-0 sm:grid-cols-[minmax(100px,0.8fr)_minmax(0,1.2fr)] sm:gap-4"><dt className="text-[#718076]">Category</dt><dd className="m-0 font-semibold text-[#2f4535]">{product.category}</dd></div>
                )}
                {product.sku && (
                  <div className="grid grid-cols-[minmax(90px,0.75fr)_minmax(0,1.25fr)] gap-2 border-b border-[#edf1ed] py-3 text-sm last:border-b-0 sm:grid-cols-[minmax(100px,0.8fr)_minmax(0,1.2fr)] sm:gap-4"><dt className="text-[#718076]">SKU</dt><dd className="m-0 font-semibold text-[#2f4535]">{product.sku}</dd></div>
                )}
              </dl>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}

export function Cart() {
  const [cart, setCart] = useState(readCart);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 6;

  useEffect(() => {
    const updateCart = () => setCart(readCart());
    window.addEventListener('se-cart-updated', updateCart);
    window.addEventListener('storage', updateCart);
    return () => {
      window.removeEventListener('se-cart-updated', updateCart);
      window.removeEventListener('storage', updateCart);
    };
  }, []);

  const save = (nextCart) => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(nextCart));
      setCart(nextCart);
      setError('');
      window.dispatchEvent(new Event('se-cart-updated'));
    } catch (saveError) {
      console.error('Could not update cart:', saveError);
      setError('Unable to update your cart. Please try again.');
    }
  };
  const selectedCart = cart.filter((item) => item.selected !== false);
  const itemCount = selectedCart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
  const subtotal = selectedCart.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 0),
    0
  );
  const pageCount = Math.ceil(cart.length / pageSize);
  const currentPage = Math.min(page, pageCount || 1);
  const visibleCart = cart.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <main className="section bg-gradient-to-b from-[#f7fbf6] via-white to-[#f5f9f2] text-[#17271d]">
      <div className="container max-w-[1060px]">
        <div className="mb-6 flex items-center gap-4 sm:mb-8">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#ebf7e5] text-[#4c9a13]">
            <ShoppingCart size={29} strokeWidth={2.2} />
          </div>
          <div>
            <h1 className="m-0 text-[clamp(1.8rem,4vw,2.25rem)] font-extrabold leading-tight tracking-[-0.04em] text-[#07512f]">Your Cart</h1>
            <p className="m-0 mt-1 text-sm text-[#536157]">Review your items and proceed to checkout</p>
          </div>
        </div>

        {!cart.length ? (
          <div className="card p-10 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#edf7e9] text-[#4c9a13]">
              <ShoppingCart size={30} />
            </div>
            <h2 className="mt-4 text-xl font-bold text-[#174b2d]">Your cart is empty</h2>
            <p className="muted mt-2">Explore our products and find something you love.</p>
            <Link to="/products" className="btn btn-primary mt-5">Browse products</Link>
          </div>
        ) : (
          <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,2.15fr)_minmax(290px,0.95fr)]">
            <section className="card px-4 py-1 sm:px-5" aria-label="Cart items">
              {visibleCart.map((item) => {
                const quantity = Math.max(1, Number(item.quantity) || 1);
                const selected = item.selected !== false;
                return (
                  <div key={item.product} className="grid grid-cols-[22px_58px_minmax(0,1fr)] items-center gap-x-3 gap-y-3 border-b border-[#e9eee9] py-4 last:border-b-0 sm:grid-cols-[22px_64px_minmax(0,1fr)_112px_68px] sm:gap-x-3">
                    <input
                      type="checkbox"
                      checked={selected}
                      aria-label={`Select ${item.name}`}
                      className="h-4 w-4 cursor-pointer accent-[#08743d]"
                      onChange={(event) => save(cart.map((cartItem) => (
                        cartItem.product === item.product
                          ? { ...cartItem, selected: event.target.checked }
                          : cartItem
                      )))}
                    />
                    <div className="h-[58px] w-[58px] overflow-hidden rounded-xl bg-[#f5f6fb] sm:h-16 sm:w-16">
                      {item.image && <img src={item.image} alt={item.name} className="h-full w-full object-cover" />}
                    </div>
                    <div className="min-w-0 self-center">
                      <p className="m-0 line-clamp-2 text-sm font-bold leading-5 text-[#17231b]">{item.name}</p>
                      <p className="m-0 mt-1 font-extrabold text-[#176b35]">₹{(Number(item.price) || 0).toLocaleString('en-IN')}</p>
                    </div>
                    <div className="col-start-2 col-span-2 flex w-fit items-center overflow-hidden rounded-lg border border-[#dfe8df] bg-[#f7fbf6] sm:col-start-auto sm:col-span-1">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        disabled={quantity <= 1}
                        onClick={() => save(cart.map((cartItem) => (
                          cartItem.product === item.product
                            ? { ...cartItem, quantity: Math.max(1, quantity - 1) }
                            : cartItem
                        )))}
                        className="flex h-9 w-9 items-center justify-center text-[#28753d] transition hover:bg-[#eaf5e7] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Minus size={15} />
                      </button>
                      <span className="min-w-9 text-center text-sm font-semibold" aria-live="polite">{quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => save(cart.map((cartItem) => (
                          cartItem.product === item.product
                            ? { ...cartItem, quantity: quantity + 1 }
                            : cartItem
                        )))}
                        className="flex h-9 w-9 items-center justify-center text-[#174b2d] transition hover:bg-[#eaf5e7]"
                      >
                        <Plus size={15} />
                      </button>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${item.name} from cart`}
                      onClick={() => save(cart.filter((cartItem) => cartItem.product !== item.product))}
                      className="col-start-3 row-start-2 inline-flex items-center gap-1 self-center justify-self-end text-xs font-medium text-red-600 transition hover:text-red-800 sm:col-start-auto sm:row-start-auto"
                    >
                      <Trash2 size={15} /> Remove
                    </button>
                  </div>
                );
              })}
              {error && <p role="alert" className="mb-3 text-sm text-red-600">{error}</p>}
              {pageCount > 1 && (
                <nav className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e9eee9] py-3" aria-label="Cart pagination">
                  <p className="m-0 text-xs text-[#68766c]" aria-live="polite">
                    Showing {(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, cart.length)} of {cart.length} items
                  </p>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setPage(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="rounded-lg border border-[#dce7dc] px-3 py-1.5 text-sm font-semibold text-[#176638] transition hover:bg-[#f1f8ed] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Previous
                    </button>
                    {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => (
                      <button
                        key={pageNumber}
                        type="button"
                        aria-label={`Go to cart page ${pageNumber}`}
                        aria-current={pageNumber === currentPage ? 'page' : undefined}
                        onClick={() => setPage(pageNumber)}
                        className={`h-8 min-w-8 rounded-lg px-2 text-sm font-semibold transition ${pageNumber === currentPage ? 'bg-[#08743d] text-white' : 'text-[#176638] hover:bg-[#f1f8ed]'}`}
                      >
                        {pageNumber}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setPage(currentPage + 1)}
                      disabled={currentPage === pageCount}
                      className="rounded-lg border border-[#dce7dc] px-3 py-1.5 text-sm font-semibold text-[#176638] transition hover:bg-[#f1f8ed] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                </nav>
              )}
              <Link to="/products" className="inline-flex items-center gap-2 py-4 text-sm font-bold text-[#176638] hover:text-[#0b4a2a]">
                <ArrowLeft size={16} /> Continue Shopping
              </Link>
            </section>

            <aside className="grid gap-3">
              <section className="card p-4 sm:p-5" aria-labelledby="cart-summary-title">
                <h2 id="cart-summary-title" className="m-0 flex items-center gap-2 text-lg font-extrabold text-[#164b2b]">
                  <ShoppingCart size={20} /> Order Summary
                </h2>
                <div className="mt-4 flex justify-between gap-3 text-sm">
                  <span>Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
                  <span className="font-medium">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="mt-2 flex justify-between gap-3 text-sm">
                  <span>Shipping</span><span className="font-medium">₹0</span>
                </div>
                <div className="mt-3 flex items-center justify-between gap-3 rounded-lg bg-[#eaf6e5] px-3 py-2.5 font-extrabold text-[#164b2b]">
                  <span>Total Amount</span><span className="text-xl">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="mt-2 flex items-center gap-2 rounded-lg bg-[#f0f8ed] px-3 py-2 text-xs font-medium text-[#34722d]">
                  <Truck size={18} className="shrink-0 text-[#4b9e1d]" />
                  Free shipping on orders ₹999+
                </div>
                <Link
                  to="/checkout"
                  aria-disabled={!selectedCart.length}
                  className={`mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#086337] to-[#006c34] px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-110 ${!selectedCart.length ? 'pointer-events-none opacity-50' : ''}`}
                >
                  <LockKeyhole size={17} /> Proceed to Checkout <ArrowRight size={17} />
                </Link>
              </section>

              <section className="card bg-gradient-to-br from-white to-[#f1f8ed] p-4 sm:p-5" aria-labelledby="shop-benefits-title">
                <h2 id="shop-benefits-title" className="m-0 flex items-center gap-2 text-base font-extrabold text-[#164b2b]">
                  <ShieldCheck size={21} className="text-[#63a928]" /> Why Shop with Us?
                </h2>
                <ul className="m-0 mt-3 grid list-none gap-2.5 p-0 text-sm text-[#26342a]">
                  <li className="flex items-center gap-3"><Truck size={17} className="text-[#62a92a]" /> Pan India Delivery</li>
                  <li className="flex items-center gap-3"><BadgeCheck size={17} className="text-[#62a92a]" /> Genuine &amp; Quality Products</li>
                  <li className="flex items-center gap-3"><IndianRupee size={17} className="text-[#62a92a]" /> Best Prices</li>
                  <li className="flex items-center gap-3"><Headphones size={17} className="text-[#62a92a]" /> Dedicated Customer Support</li>
                </ul>
              </section>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

export function Checkout() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'cod',
  });
  const [error, setError] = useState('');
  const cart = readCart().filter((item) => item.selected !== false);

  const submit = async (event) => {
    event.preventDefault();
    try {
      const { data } = await api.post('/orders', {
        items: cart.map((item) => ({ product: item.product, quantity: item.quantity })),
        shippingAddress: form,
        paymentMethod: form.paymentMethod,
      });
      const remainingCart = readCart().filter((item) => item.selected === false);
      localStorage.setItem(CART_KEY, JSON.stringify(remainingCart));
      window.dispatchEvent(new Event('se-cart-updated'));
      navigate('/account?tab=orders', { state: { placed: data.order.orderNumber } });
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to place order');
    }
  };

  if (authLoading) return <main className="section container">Checking sign-in...</main>;
  if (!cart.length) return <Navigate to="/cart" replace />;
  if (!user) return <Navigate to="/login" replace state={{ from: { pathname: '/checkout' } }} />;

  return (
    <main className="section">
      <div className="container max-w-2xl">
        <h1 className="section-title">Checkout</h1>
        <form onSubmit={submit} className="card mt-8 grid gap-4 p-7 sm:grid-cols-2">
          {[
            ['name', 'Full name'],
            ['phone', 'Phone'],
            ['address', 'Address'],
            ['city', 'City'],
            ['state', 'State'],
            ['pincode', 'PIN code'],
          ].map(([key, label]) => (
            <label key={key} className="text-sm font-semibold">
              {label}
              <input
                required
                className="field mt-2"
                value={form[key]}
                onChange={(event) => setForm({ ...form, [key]: event.target.value })}
              />
            </label>
          ))}
          <label className="text-sm font-semibold sm:col-span-2">
            Payment method
            <select
              className="field mt-2"
              value={form.paymentMethod}
              onChange={(event) => setForm({ ...form, paymentMethod: event.target.value })}
            >
              <option value="cod">Cash on delivery</option>
              <option value="online" disabled>Online payment (gateway not configured)</option>
            </select>
          </label>
          <p className="text-sm text-red-600 sm:col-span-2">{error}</p>
          <button className="btn btn-primary sm:col-span-2">Place order</button>
        </form>
      </div>
    </main>
  );
}

export function Account() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState('');
  const [wishlist, setWishlist] = useState([]);
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'profile';
  const showingProfile = activeTab === 'profile';
  const showingOrders = activeTab === 'orders';
  const showingWishlist = searchParams.get('tab') === 'wishlist';

  useEffect(() => {
    if (!user) {
      setOrders([]);
      setOrdersLoading(false);
      return undefined;
    }

    setOrdersLoading(true);
    api.get('/orders/my')
      .then((response) => setOrders(response.data.items || []))
      .catch((error) => {
        setOrdersError(error.response?.data?.message || 'Unable to load your orders.');
      })
      .finally(() => setOrdersLoading(false));
    return undefined;
  }, [user]);

  useEffect(() => {
    const loadWishlist = () => {
      try {
        const saved = JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]');
        setWishlist(Array.isArray(saved) ? saved : []);
      } catch (error) {
        console.error('Could not load wishlist:', error);
        setWishlist([]);
      }
    };

    loadWishlist();
    window.addEventListener('storage', loadWishlist);
    window.addEventListener('samriddhi-wishlist-updated', loadWishlist);

    return () => {
      window.removeEventListener('storage', loadWishlist);
      window.removeEventListener('samriddhi-wishlist-updated', loadWishlist);
    };
  }, []);

  return (
    <main className="section">
      <div className="container">
        <h1 className="section-title">
          {showingWishlist ? 'Your wishlist' : `Hello, ${user?.name || 'there'}`}
        </h1>
        <nav className="mt-5 flex gap-5 border-b border-gray-200" aria-label="Account sections">
          <Link
            to="/account?tab=profile"
            className={`border-b-2 pb-3 font-semibold ${showingProfile ? 'border-forest text-forest' : 'border-transparent muted'}`}
          >
            Profile
          </Link>
          <Link
            to="/account?tab=orders"
            className={`border-b-2 pb-3 font-semibold ${showingOrders ? 'border-forest text-forest' : 'border-transparent muted'}`}
          >
            My orders
          </Link>
          <Link
            to="/account?tab=wishlist"
            className={`border-b-2 pb-3 font-semibold ${showingWishlist ? 'border-forest text-forest' : 'border-transparent muted'}`}
          >
            Wishlist
          </Link>
        </nav>

        {showingProfile ? (
          <section className="card mt-8 max-w-2xl p-6 sm:p-8">
            <h2 className="text-xl font-bold">Account information</h2>
            <dl className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <dt className="muted text-sm">Full name</dt>
                <dd className="mt-1 font-semibold">{user?.name || 'Not provided'}</dd>
              </div>
              <div>
                <dt className="muted text-sm">Email address</dt>
                <dd className="mt-1 break-all font-semibold">{user?.email || 'Not provided'}</dd>
              </div>
              <div>
                <dt className="muted text-sm">Phone number</dt>
                <dd className="mt-1 font-semibold">{user?.phone || 'Not provided'}</dd>
              </div>
              <div>
                <dt className="muted text-sm">Account type</dt>
                <dd className="mt-1 font-semibold capitalize">{user?.role || 'Customer'}</dd>
              </div>
            </dl>
            <Link to="/account?tab=orders" className="btn btn-primary mt-7">
              View my orders
            </Link>
          </section>
        ) : showingWishlist ? (
          wishlist.length ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {wishlist.map((product) => (
                <ProductCard
                  key={product._id || product.id}
                  product={product}
                />
              ))}
            </div>
          ) : (
            <div className="card muted mt-8 p-8">
              Your wishlist is empty. <Link className="font-bold text-forest" to="/products">Explore products</Link>.
            </div>
          )
        ) : (
          <>
            <p className="muted mt-2">Your order history and delivery details</p>
            {ordersError && (
              <p role="alert" className="mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700">
                {ordersError}
              </p>
            )}
            <div className="mt-8 grid gap-4">
              {orders.map((order) => (
                <article className="card p-5 sm:p-6" key={order._id}>
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-gray-100 pb-4">
                    <div>
                      <h2 className="font-bold">Order {order.orderNumber || order._id}</h2>
                      <p className="muted mt-1 text-sm">
                        {order.createdAt
                          ? new Date(order.createdAt).toLocaleString('en-IN')
                          : 'Date unavailable'}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="inline-flex rounded-full bg-green-50 px-3 py-1 text-sm font-semibold capitalize text-forest">
                        {order.status || 'pending'}
                      </span>
                      <p className="mt-2 font-bold">
                        ₹{Number(order.total || 0).toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-5 md:grid-cols-2">
                    <section>
                      <h3 className="text-sm font-bold">Items</h3>
                      <div className="mt-2 grid gap-3">
                        {(order.items || []).map((item, index) => (
                          <div key={`${item.product || item.name}-${index}`} className="flex items-center gap-3">
                            {item.image && (
                              <img
                                src={item.image}
                                alt=""
                                className="h-12 w-12 rounded-lg bg-green-50 object-cover"
                              />
                            )}
                            <div className="min-w-0 flex-1">
                              <p className="font-semibold">{item.name || 'Product'}</p>
                              <p className="muted text-sm">
                                Qty {item.quantity || 1} · ₹{Number(item.price || 0).toLocaleString('en-IN')} each
                              </p>
                            </div>
                          </div>
                        ))}
                        {!order.items?.length && <p className="muted text-sm">No item details available.</p>}
                      </div>
                    </section>

                    <section>
                      <h3 className="text-sm font-bold">Delivery and payment</h3>
                      <address className="muted mt-2 not-italic text-sm leading-6">
                        {order.shippingAddress?.name && <>{order.shippingAddress.name}<br /></>}
                        {order.shippingAddress?.phone && <>{order.shippingAddress.phone}<br /></>}
                        {order.shippingAddress?.address && <>{order.shippingAddress.address}<br /></>}
                        {[
                          order.shippingAddress?.city,
                          order.shippingAddress?.state,
                          order.shippingAddress?.pincode,
                        ].filter(Boolean).join(', ') || 'Delivery address unavailable'}
                      </address>
                      <p className="mt-3 text-sm">
                        <span className="muted">Payment: </span>
                        <span className="font-semibold">
                          {order.paymentMethod === 'cod' ? 'Cash on delivery' : order.paymentMethod || 'Not provided'}
                        </span>
                        {order.paymentStatus && (
                          <span className="muted"> · {order.paymentStatus}</span>
                        )}
                      </p>
                    </section>
                  </div>

                  <div className="mt-5 flex flex-wrap justify-end gap-x-6 gap-y-1 border-t border-gray-100 pt-4 text-sm">
                    <p><span className="muted">Subtotal: </span>₹{Number(order.subtotal || 0).toLocaleString('en-IN')}</p>
                    <p><span className="muted">Shipping: </span>₹{Number(order.shipping || 0).toLocaleString('en-IN')}</p>
                    <p className="font-bold"><span className="muted font-normal">Total: </span>₹{Number(order.total || 0).toLocaleString('en-IN')}</p>
                  </div>
                </article>
              ))}
              {ordersLoading && (
                <div className="card muted p-8 text-center">Loading your orders...</div>
              )}
              {!ordersLoading && !ordersError && !orders.length && (
                <div className="card muted p-8">
                  No orders yet. <Link className="font-bold text-forest" to="/products">Explore products</Link>.
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
