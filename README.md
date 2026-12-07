# MeteoMarket — KR5 React Shop

Учебный интернет-магазин на React + Vite. Каталог товаров MeteoMarket сохранён из исходной HTML/CSS/JavaScript версии.

## Запуск

1. Установить Node.js (LTS).
2. В папке проекта выполнить `npm install`.
3. Запустить `npm run dev` и открыть адрес, указанный Vite.

## Возможности

- React functional components, JSX и props;
- каталог, карточки, поиск по названию, фильтр по категории, сортировка по цене/названию;
- маршруты `/`, `/catalog`, `/catalog/:productId`, `/order`, `/cart`, `/favorites`, wildcard 404;
- загрузка каталога через API-слой `src/api/productsApi.js` из `public/products.json`, состояния loading/error;
- форма заявки с controlled inputs, валидацией и демонстрационным подтверждением;
- корзина с количеством, удалением и расчётом общей суммы;
- избранное и сохранение корзины/избранного в localStorage.

## Структура

- `index.html` - основная страница, подключение контеер реакт
- `package.json` - библиотеки и команды для запуска
- `utils/fromValidation` - форма валидации
- `public/products` - контейнер продуктов (тестовые данные)
- `public/images` - изображения
- `src/main.jsx` — подключает маршрутизацию, реакт, стили;
- `src/App.jsx` — хранит состояния, определяет маршрут;
- `src/api/productsApi.js` — получает список товаров и выдаёт ошибку в случае неудачи;
- `src/components` — Header, CatalogControls, ProductCard, ProductList, Footer - отображение компонентов страниц;
- `src/pages` — страницы приложения;