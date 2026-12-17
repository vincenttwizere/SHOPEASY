import { useEffect, useState } from "react";
import { getProducts, getWishlist, addToWishlist, removeFromWishlist, addToCart } from "../api";
import ProductsCard from "../components/ProductsCard";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Products({ items: propItems, searchQuery }) {
  const [items, setItems] = useState(propItems || []);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [wishlist, setWishlist] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('');
  const [cartMessage, setCartMessage] = useState('');
  const [retryCount, setRetryCount] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();
  const { openAuthModal } = useAuth();

  // Get category from URL params
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const category = searchParams.get('category');
    setCategoryFilter(category || 'all');
  }, [location.search]);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const token = localStorage.getItem('token');
        
        // Fetch products with optional category filter
        const data = await getProducts({ q: searchQuery, category: categoryFilter !== 'all' ? categoryFilter : undefined });
        
        // Only fetch wishlist if user is authenticated
        let wishlistData = [];
        if (token) {
          try {
            wishlistData = await getWishlist();
          } catch {
            wishlistData = [];
          }
        }

        const mapped = data.map((p) => ({
          id: p.id,
          name: p.name,
          price: p.price,
          originalPrice: p.original_price,
          image: p.image_url || p.image || '',
          images: p.images || [],
          description: p.description || '',
          category: p.category || '',
          features: p.features || [],
          colors: typeof p.colors === 'string' ? JSON.parse(p.colors || '[]') : (p.colors || []),
          sizes: typeof p.sizes === 'string' ? JSON.parse(p.sizes || '[]') : (p.sizes || [])
        }));

        if (mounted) {
          setItems(mapped);
          if (Array.isArray(wishlistData)) {
            setWishlist(wishlistData.map(w => w.product_id));
          }
        }
      } catch (err) {
        console.error('Failed to load products', err);
        if (mounted) setError("We couldn't load products. Check your connection and try again.");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, [searchQuery, categoryFilter, retryCount]);

  const toggleWishlist = async (productId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      openAuthModal();
      return;
    }

    const isIn = wishlist.includes(productId);
    try {
      if (isIn) {
        await removeFromWishlist(productId);
        setWishlist(prev => prev.filter(id => id !== productId));
      } else {
        await addToWishlist(productId);
        setWishlist(prev => [...prev, productId]);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to update wishlist.");
    }
  };

  const handleAddToCart = async (product) => {
    const token = localStorage.getItem('token');
    if (!token) {
      openAuthModal();
      return;
    }
    try {
      await addToCart({ productId: product.id, quantity: 1 });
      setCartMessage(`"${product.name}" added to cart!`);
      setTimeout(() => setCartMessage(''), 3000);
    } catch (err) {
      console.error(err);
      alert("Failed to add to cart");
    }
  };

  const handleBuyNow = async (product) => {
    const token = localStorage.getItem('token');
    if (!token) {
      openAuthModal();
      return;
    }
    try {
      await addToCart({ productId: product.id, quantity: 1 });
      navigate('/cart');
    } catch (err) {
      console.error(err);
      alert("Failed to process buy now");
    }
  };

  // compute categories for filter
  const categories = Array.from(new Set(items.map(p => p.category).filter(Boolean)));

  // apply front-end filters and sorting
  let displayed = [...items];
  if (categoryFilter !== 'all') {
    displayed = displayed.filter(p => p.category === categoryFilter);
  }
  if (sortOrder === 'priceAsc') {
    displayed.sort((a, b) => a.price - b.price);
  } else if (sortOrder === 'priceDesc') {
    displayed.sort((a, b) => b.price - a.price);
  } else if (sortOrder === 'newest') {
    // assuming items have id order roughly state, else nothing
  }

  const clearFilters = () => {
    setCategoryFilter('all');
    setSortOrder('');
    if (location.search) navigate('/products', { replace: true });
  };
  const hasActiveFilters = Boolean(searchQuery) || categoryFilter !== 'all' || Boolean(sortOrder);
  const isCatalogPage = location.pathname === '/products';

  return (
    <div className={`products-page${isCatalogPage ? ' catalog-page' : ''}`}>
      <div className="products-header">
        <h1>Our Products</h1>
        <p>Browse our collection of quality products</p>
        {searchQuery && <p className="search-result">Showing results for "<strong>{searchQuery}</strong>"</p>}
      </div>

      <div className="products-filters">
        <select
          aria-label="Filter products by category"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="all">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <select
          aria-label="Sort products"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="priceAsc">Price: Low to High</option>
          <option value="priceDesc">Price: High to Low</option>
          <option value="newest">Newest</option>
        </select>
      </div>

      {cartMessage && <div className="products-alert" role="status">{cartMessage}</div>}

      <div className="products-grid" aria-busy={loading}>
        {loading && (
          <div className="products-state products-loading" role="status" aria-live="polite">
            <span className="products-spinner" aria-hidden="true" />
            <p>Loading products...</p>
          </div>
        )}
        {!loading && error && (
          <div className="products-state products-error" role="alert">
            <h2>Products unavailable</h2>
            <p>{error}</p>
            <button type="button" className="products-state-button" onClick={() => setRetryCount(count => count + 1)}>
              Try again
            </button>
          </div>
        )}
        {!loading && !error && displayed.length === 0 && (
          <div className="products-state products-empty">
            <h2>{items.length === 0 ? 'No products available yet' : 'No products match your filters'}</h2>
            <p>
              {items.length === 0
                ? 'Please check back soon for new products.'
                : 'Try a different search or clear your filters to see more products.'}
            </p>
            {hasActiveFilters && (
              <button type="button" className="products-state-button" onClick={clearFilters}>
                Clear filters
              </button>
            )}
          </div>
        )}
        {!loading && !error && displayed.map((product) => (
          <ProductsCard
            key={product.id}
            {...product}
            inWishlist={wishlist.includes(product.id)}
            onToggleWishlist={toggleWishlist}
            onAddToCart={() => handleAddToCart(product)}
            onBuyNow={() => handleBuyNow(product)}
          />
        ))}
      </div>
    </div>
  );
}



