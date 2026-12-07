import { Link } from 'react-router-dom';
import ProductList from '../components/ProductList';

export default function HomePage(props) {
    return (
        <>
            <section className="hero">
                <img
                    src="/images/background.jpg"
                    alt="MeteoMarket"
                    onError={(e) => (e.currentTarget.style.display = 'none')}
                />
                <div className="hero__content">
                    <h1>MeteoMarket</h1>
                    <p>Выбирайте настроение погоды</p>
                    <Link className="button button--primary" to="/catalog">
                        Перейти в каталог
                    </Link>
                </div>
            </section>

            <section className="section" id="popular">
                <h2>Популярные товары</h2>
                <ProductList products={props.products.slice(0, 4)} {...props} />
            </section>
        </>
    );
}