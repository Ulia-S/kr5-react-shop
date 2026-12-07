// Ввод поиска, филтр, сортировка

// Компонент панели фильтров
export default function CatalogControls({
    query,
    setQuery,
    category,
    setCategory,
    sort,
    setSort,
}) {
    return (
        <div className="catalog-controls">
            <input
                value={query} // ввод
                onChange={(e) => setQuery(e.target.value)} // изменение в строке
                placeholder="Поиск по названию"
                aria-label="Поиск"
            />

            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            >
                <option value="all">Все категории</option>
                <option value="day">День</option>
                <option value="night">Ночь</option>
                <option value="storm">Гроза</option>
                <option value="winter">Зима</option>
            </select>

            <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="default">Без сортировки</option>
                <option value="price-asc">Цена: по возрастанию</option>
                <option value="price-desc">Цена: по убыванию</option>
                <option value="title-asc">Название: А–Я</option>
            </select>
        </div>
    );
}
