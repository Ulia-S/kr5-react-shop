// Создаёт список карточек товаров

import ProductCard from './ProductCard';

export default function ProductList(props) {
    return (
        <div className="products-grid">
            {props.products.map((p) => ( // в формате сетки. рендер списка. {...props} - Spread-оператор: раскрывает все поля объекта props в отдельные атрибуты
                <ProductCard key={p.id} product={p} {...props} />
            ))}
        </div>
    );
}