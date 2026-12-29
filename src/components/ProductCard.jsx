
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Heart, ImageOff } from 'lucide-react';

const WISHLIST_KEY = 'samriddhi-wishlist';

export default function ProductCard({ product, onAdd }) {
  const location = useLocation();

  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [failedImage, setFailedImage] = useState('');

  const imageUrl = product.images?.[0] || '';
  const productId = String(product._id || product.id);
  const hasStock = Number(product.stock) > 0;

  // Cart success message
  useEffect(() => {
    if (!addedToCart) return undefined;

    const timeout = window.setTimeout(
      () => setAddedToCart(false),
      2200
    );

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
              String(item._id || item.id) === productId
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
  }, [productId]);

  // Add / Remove Wishlist
  const toggleWishlist = () => {
    try {
      const wishlist = JSON.parse(
        localStorage.getItem(WISHLIST_KEY) || '[]'
      );

      const exists = wishlist.some(
        (item) =>
          String(item._id || item.id) === productId
      );

      const updatedWishlist = exists
        ? wishlist.filter(
            (item) =>
              String(item._id || item.id) !== productId
          )
        : [...wishlist, product];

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
    if (!hasStock) return;

    if (onAdd) {
      onAdd(product);
      setAddedToCart(true);
      return;
    }

    try {
      const cart = JSON.parse(
        localStorage.getItem('se_cart') || '[]'
      );

      const found = cart.find(
        (item) => String(item.product) === productId
      );

      if (found) {
        if (found.quantity >= Number(product.stock)) {
          return;
        }

        found.quantity++;
      } else {
        cart.push({
          product: product._id || product.id,
          name: product.name,
          price: product.price,
          image: imageUrl,
          quantity: 1,
        });
      }

      localStorage.setItem(
        'se_cart',
        JSON.stringify(cart)
      );

      window.dispatchEvent(
        new Event('se-cart-updated')
      );

      setAddedToCart(true);
    } catch (error) {
      console.error('Cart update failed:', error);
    }
  };

  // Save catalogue scroll position
  const saveCataloguePosition = () => {
    try {
      sessionStorage.setItem(
        'se-products-scroll-y',
        String(window.scrollY)
      );
    } catch (error) {
      console.error(
        'Could not save catalogue scroll position:',
        error
      );
    }
  };

  const productDetailState = {
    catalogueUrl: `${location.pathname}${location.search}`,
  };

  const productUrl =
    `/products/${product.slug || productId}`;

  return (
    <article
      className="
        group relative flex h-full min-w-0 flex-col
        overflow-hidden rounded-2xl
        border border-[#e8eee7] bg-white
        shadow-[0_10px_35px_rgb(16_56_29_/_5%)]
        transition-all duration-300
        hover:-translate-y-1.5
        hover:border-[#cfdfd0]
        hover:shadow-[0_22px_45px_rgb(16_56_29_/_16%)]
      "
    >
      {/* Product Image */}
      <div className="relative shrink-0">

        <Link
          to={productUrl}
          state={productDetailState}
          onClick={saveCataloguePosition}
          className="block cursor-pointer"
        >
          <div
            className="
              flex h-[260px] w-full
              items-center justify-center
              overflow-hidden bg-white
              p-4 sm:h-[290px] lg:h-[320px]
            "
          >
            {imageUrl && failedImage !== imageUrl ? (
              <img
                src={imageUrl}
                alt={product.name}
                loading="lazy"
                decoding="async"
                onError={() => setFailedImage(imageUrl)}
                className="
                  block h-full w-full
                  object-contain object-center
                  transition-transform duration-500
                  ease-out group-hover:scale-[1.02]
                "
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-[#075b35]/60">

                <div className="mb-3 grid h-20 w-20 place-items-center rounded-full bg-green-50">
                  <ImageOff size={32} />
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
          className={`
            absolute right-3 top-3 z-10
            flex h-10 w-10 cursor-pointer
            items-center justify-center
            rounded-full shadow-md
            transition-all duration-300
            hover:scale-110
            ${
              isWishlisted
                ? 'bg-red-500 text-white'
                : 'bg-white text-gray-600 hover:bg-red-50 hover:text-red-500'
            }
          `}
        >
          <Heart
            size={20}
            fill={isWishlisted ? 'currentColor' : 'none'}
          />
        </button>

      </div>

      {/* Product Details */}
      <Link
        to={productUrl}
        state={productDetailState}
        onClick={saveCataloguePosition}
        className="flex flex-1 cursor-pointer flex-col"
      >
        <div className="flex flex-1 flex-col border-t border-[#eef2ed] p-5">

          {/* Category */}
          <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#669d32]">
            {product.category || 'Product'}
          </div>

          {/* Product Name */}
          <h3
            className="
              mt-2 min-h-[52px] line-clamp-2
              text-lg font-bold leading-[26px]
              text-[#14231b] transition-colors
              group-hover:text-[#075b35]
            "
          >
            {product.name}
          </h3>

          {/* Short Description */}
          <p className="mt-2 min-h-10 line-clamp-2 text-sm leading-5 text-[#68766c]">
            {product.shortDescription ||
              'Explore product details and usage information.'}
          </p>

          {/* Price */}
          <div className="mt-auto flex items-center justify-between pt-5">

            <div className="flex flex-wrap items-center gap-2">

              <b className="text-xl font-extrabold text-[#075b35]">
                ₹{Number(product.price || 0).toLocaleString('en-IN')}
              </b>

              {Number(product.compareAtPrice) >
                Number(product.price) && (
                <span className="text-sm text-gray-400 line-through">
                  ₹{Number(product.compareAtPrice).toLocaleString('en-IN')}
                </span>
              )}

            </div>

            <span
              className="
                grid h-9 w-9 shrink-0
                place-items-center rounded-full
                bg-green-50 text-[#075b35]
                transition-colors duration-300
                group-hover:bg-[#075b35]
                group-hover:text-white
              "
            >
              <ArrowUpRight size={18} />
            </span>

          </div>

        </div>
      </Link>

      {/* Add to Cart */}
      <div className="mt-auto px-5 pb-5">

        <button
          type="button"
          disabled={!hasStock}
          onClick={addToCart}
          className={`
            w-full cursor-pointer rounded-full
            px-5 py-3 font-bold text-white
            transition-all duration-300
            active:scale-[0.98]
            disabled:cursor-not-allowed
            disabled:opacity-40
            ${
              addedToCart
                ? 'bg-green-600'
                : 'bg-[#075b35] hover:bg-[#064629]'
            }
          `}
        >
          {!hasStock
            ? 'Out of stock'
            : addedToCart
              ? 'Added to cart ✓'
              : 'Add to cart'}
        </button>

        <p aria-live="polite" className="sr-only">
          {addedToCart
            ? `${product.name} added to cart`
            : ''}
        </p>

      </div>

    </article>
  );
}
