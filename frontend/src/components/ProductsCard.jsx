import { Heart, ShoppingCart, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductsCard = ({
    id,
    name,
    price,
    originalPrice,
    category,
    image,
    inWishlist,
    onToggleWishlist,
    onAddToCart,
    onBuyNow,
    colors = [],
    sizes = []
}) => {
    const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;
    const detailsState = { product: { id, name, price, originalPrice, category, image } };

    return (
        <article className="product-card">
            <div className="product-image-container">
                <Link
                    className="product-card-image-link"
                    to={`/details/${id}`}
                    state={detailsState}
                    aria-label={`View ${name} details`}
                >
                    <img src={image} alt={name} loading="lazy" decoding="async" />
                </Link>
                {discount > 0 && <span className="discount-badge">-{discount}%</span>}
                <button
                    className={`wishlist-btn-card ${inWishlist ? 'active' : ''}`}
                    type="button"
                    onClick={() => onToggleWishlist(id)}
                    title={inWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
                    aria-label={inWishlist ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
                    aria-pressed={inWishlist}
                >
                    <Heart size={20} fill={inWishlist ? "currentColor" : "none"} strokeWidth={inWishlist ? 0 : 2} />
                </button>
            </div>

            <div className="product-info-card">
                <span className="category-tag">{category}</span>
                <h3 className="product-title" title={name}>
                    <Link to={`/details/${id}`} state={detailsState}>{name}</Link>
                </h3>

                <div className="price-row">
                    <span className="current-price">${Number(price).toFixed(2)}</span>
                    {originalPrice && Number(originalPrice) > Number(price) && (
                        <span className="original-price">${Number(originalPrice).toFixed(2)}</span>
                    )}
                </div>

                {/* Colors and Sizes Display */}
                <div className="product-variants">
                    {colors && colors.length > 0 && (
                        <div className="variant-group">
                            <span className="variant-label">Colors:</span>
                            <div className="color-options">
                                {colors.map((color, idx) => (
                                    <span key={idx} className="color-badge" title={color}>
                                        <span className="color-swatch" style={{ backgroundColor: color }}></span>
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                    {sizes && sizes.length > 0 && (
                        <div className="variant-group">
                            <span className="variant-label">Sizes:</span>
                            <div className="size-options">
                                {sizes.map((size, idx) => (
                                    <span key={idx} className="size-badge">
                                        {size}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="card-actions">
                    <button
                        className="action-btn cart-btn"
                        type="button"
                        onClick={() => onAddToCart({ id, name, price, image })}
                        title="Add to Cart"
                        aria-label={`Add ${name} to cart`}
                    >
                        <ShoppingCart size={18} />
                    </button>
                    <button
                        className="action-btn buy-btn"
                        type="button"
                        onClick={() => onBuyNow({ id, name, price, image })}
                        title="Buy Now"
                    >
                        Buy Now
                    </button>
                </div>
            </div>
        </article>
    );
}

export default ProductsCard;