// Информация  товаре

import { useParams, Link } from 'react-router-dom';

export default function ProductPage({
    products,
    onAdd,
    onFavorite,
    favorites,
}) {
    const { productId } = useParams();
    const product = products.find((x) => String(x.id) === productId);

    if (!product) {
        return (
            <section className="section">
                <h1>Товар не найден</h1>
                <Link to="/catalog">В каталог</Link>
            </section>
        );
    }

    const favorite = favorites.includes(product.id);

    return (
        <section className="section product-detail">
            <h1>{product.title}</h1>

            <img
                src={`/${product.image}`}
                alt={product.title}
                onError={(e) => (e.currentTarget.style.display = 'none')}
            />

            <p>{product.description}</p>
            <p>Категория: {product.category}</p>
            <p>Рейтинг: {product.rating}</p>
            <strong>{product.price.toLocaleString('ru-RU')} руб.</strong>

            <div>
                <button
                    className="button button--primary"
                    onClick={() => onAdd(product)}
                >
                    В корзину
                </button>{' '}
                <button
                    className="button button--secondary"
                    onClick={() => onFavorite(product.id)}
                >
                    {favorite ? '♥ В избранном' : '♡ В избранное'}
                </button>
            </div>
        </section>
    );
}
