export async function getProducts() {
  // HTTP-запрос к файлу, await ждёт завершения запроса
  const response = await fetch('/products.json');
  if (!response.ok) throw new Error('Не удалось загрузить каталог товаров');
  return response.json();
}
