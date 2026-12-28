
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Heart } from 'lucide-react';

const WISHLIST_KEY = 'samriddhi-wishlist';

export default function ProductCard({ product, onAdd }) {
  const location = useLocation();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    if (!addedToCart) return undefined;

    const timeout = window.setTimeout(() => setAddedToCart(false), 2200);
    return () => window.clearTimeout(timeout);
  }, [addedToCart]);

  // Check wishlist status
  useEffect(() => {
    const checkWishlist = () => {
      try {
        const wishlist = JSON.parse(
          localStorage.getItem(WISHLIST_KEY) || '[]'
        );

        setIsWishlisted(
          wishlist.some(
            (item) =>
              String(item._id || item.id) ===
              String(product._id || product.id)
          )
        );
      } catch {
        setIsWishlisted(false);
      }
    };

    checkWishlist();

    window.addEventListener('storage', checkWishlist);
    window.addEventListener(
      'samriddhi-wishlist-updated',
      checkWishlist
    );

    return () => {
      window.removeEventListener('storage', checkWishlist);
      window.removeEventListener(
        'samriddhi-wishlist-updated',
        checkWishlist
      );
    };
  }, [product._id, product.id]);

  // Add / Remove Wishlist
  const toggleWishlist = () => {
    try {
      const wishlist = JSON.parse(
        localStorage.getItem(WISHLIST_KEY) || '[]'
      );

      const productId = String(product._id || product.id);

      const exists = wishlist.some(
        (item) =>
          String(item._id || item.id) === productId
      );

      let updatedWishlist;

      if (exists) {
        updatedWishlist = wishlist.filter(
          (item) =>
            String(item._id || item.id) !== productId
        );
      } else {
        updatedWishlist = [...wishlist, product];
      }

      localStorage.setItem(
        WISHLIST_KEY,
        JSON.stringify(updatedWishlist)
      );

      setIsWishlisted(!exists);

      window.dispatchEvent(
        new Event('samriddhi-wishlist-updated')
      );
    } catch (error) {
      console.error('Wishlist update failed:', error);
    }
  };

  // Add to Cart
  const addToCart = () => {
    if (onAdd) {
      onAdd(product);
      setAddedToCart(true);
      return;
    }

    const cart = JSON.parse(
      localStorage.getItem('se_cart') || '[]'
    );

    const found = cart.find(
      (item) => item.product === product._id
    );

    if (found) {
      found.quantity++;
    } else {
      cart.push({
        product: product._id,
        name: product.name,
        price: product.price,
        image: product.images?.[0] || '',
        quantity: 1,
      });
    }

    localStorage.setItem('se_cart', JSON.stringify(cart));

    window.dispatchEvent(
      new Event('se-cart-updated')
    );

    setAddedToCart(true);
  };

  const saveCataloguePosition = () => {
    try {
      sessionStorage.setItem('se-products-scroll-y', String(window.scrollY));
    } catch (error) {
      console.error('Could not save catalogue scroll position:', error);
    }
  };

  const productDetailState = {
    catalogueUrl: `${location.pathname}${location.search}`,
  };

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-[#e8eee7] bg-white shadow-[0_10px_35px_rgb(16_56_29_/_5%)] transition duration-300 hover:-translate-y-1.5 hover:border-[#cfdfd0] hover:shadow-[0_22px_45px_rgb(16_56_29_/_16%)]">

      {/* Product Image */}
      <div className="relative">

        <Link
          to={`/products/${product.slug || product._id}`}
          state={productDetailState}
          onClick={saveCataloguePosition}
        >

          <div className="grid h-52 place-items-center overflow-hidden bg-[#f7f7fc]">

            {product.images?.[0] ? (
              <img
                src={product.images[0]}
                alt={product.name}
                className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.09]"
              />
            ) : (
              <div className="text-center text-[#075b35]/60">
                <div className="mx-auto mb-2 grid h-20 w-20 place-items-center rounded-full bg-white">
                  <span className="text-3xl">✳</span>
                </div>

                <span className="text-xs font-bold tracking-widest">
                  PRODUCT IMAGE
                </span>
              </div>
            )}

          </div>

        </Link>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={toggleWishlist}
          aria-label={
            isWishlisted
              ? 'Remove from wishlist'
              : 'Add to wishlist'
          }
          aria-pressed={isWishlisted}
          className={`absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full shadow-md transition ${isWishlisted
              ? 'bg-red-500 text-white'
              : 'bg-white text-gray-600 hover:bg-red-50 hover:text-red-500'
            }`}
        >
          <Heart
            size={20}
            fill={isWishlisted ? 'currentColor' : 'none'}
          />
        </button>

      </div>

      {/* Product Details */}
      <Link
        to={`/products/${product.slug || product._id}`}
        state={productDetailState}
        onClick={saveCataloguePosition}
      >

        <div className="p-5">

          <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#669d32]">
            {product.category || 'Product'}
          </div>

          <h3 className="mt-2 text-lg font-bold text-[#14231b]">
            {product.name}
          </h3>

          <p className="mt-2 line-clamp-2 min-h-10 text-sm text-[#68766c]">
            {product.shortDescription ||
              'Explore product details and usage information.'}
          </p>

          <div className="flex items-center justify-between mt-5">

            <b className="text-[#075b35]">
              ₹{Number(product.price || 0).toLocaleString('en-IN')}
            </b>

            <span className="grid h-9 w-9 place-items-center rounded-full bg-green-50 text-[#075b35]">
              <ArrowUpRight size={18} />
            </span>

          </div>

        </div>

      </Link>

      {/* Add to Cart */}
      <div className="px-5 pb-5">

        <button
          disabled={!product.stock}
          onClick={addToCart}
          className="w-full rounded-full bg-[#075b35] px-5 py-2.5 font-bold text-white transition hover:bg-[#064629] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {product.stock ? (addedToCart ? 'Added to cart ✓' : 'Add to cart') : 'Out of stock'}
        </button>
        <p aria-live="polite" className="sr-only">
          {addedToCart ? `${product.name} added to cart` : ''}
        </p>

      </div>

    </article>
  );
}
