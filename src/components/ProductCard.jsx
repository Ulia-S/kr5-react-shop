// Показывает товар и кнопки взаимодействия

// SPA-навигация
import { Link } from 'react-router-dom';

// Пропсы карточки товара
export default function ProductCard({ product, onAdd, onFavorite, isFavorite }) {
    const favorite = isFavorite(product.id);

    return (
        <article className="product-card bmw-card">
            <Link className="bmw-card__media" to={`/catalog/${product.id}`}>
                <img
                    src={`/${product.image}`}
                    alt={product.title}
                    onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/images/image-placeholder.svg';
                    }}
                />
            </Link>

            <button
                type="button"
                className={`button button--secondary fav-btn${favorite ? ' is-favorite' : ''}`}
                onClick={() => onFavorite(product.id)}
                aria-label={favorite ? 'Убрать из избранного' : 'Добавить в избранное'}
                aria-pressed={favorite}
            >
                {favorite ? '♥' : '♡'}
            </button>

            <div className="product-card__content">
                <h3>
                    <Link to={`/catalog/${product.id}`}>{product.title}</Link>
                </h3>
                <p>{product.description}</p>
                <strong>{product.price.toLocaleString('ru-RU')} руб.</strong>
                
                <button
                    className="button button--primary"
                    onClick={() => onAdd(product)}
                >
                    В корзину
                </button>
            </div>
        </article>
    );
}
