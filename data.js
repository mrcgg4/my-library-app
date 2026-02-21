// Файл для работы с данными приложения
// В реальном проекте здесь были бы запросы к серверу или базе данных
// Массив книг - наше временное хранилище данных
// Каждая книга - объект с определенными свойствами
let books = [
{
id: 1, // Уникальный идентификатор книги
title: "Мастер и Маргарита", // Название книги
author: "Михаил Булгаков", // Автор книги
year: 1966, // Год издания
genres: ["Роман", "Фантастика", "Сатира"], // Массив жанров
status: "read", // Статус: planned, reading, read
rating: 5 // Рейтинг от 0 до 5
},
{
id: 2,
title: "Преступление и наказание",
author: "Федор Достоевский",
year: 1866,
genres: ["Роман", "Психологический"],
status: "read",
rating: 4
},
{
id: 3,
title: "1984",
author: "Джордж Оруэлл",
year: 1949,
genres: ["Антиутопия", "Фантастика", "Политика"],
status: "read",
rating: 5
},
{
id: 4,
title: "Война и мир",
author: "Лев Толстой",
year: 1869,
genres: ["Роман", "Исторический"],
status: "reading", // Читаю сейчас
rating: 0 // Еще не оценил
},
{
id: 5,
title: "Гарри Поттер и философский камень",
author: "Джоан Роулинг",
year: 1997,
genres: ["Фэнтези", "Приключения"],
status: "planned", // Запланирована к прочтению
rating: 0
}
];
// Функция для сохранения массива книг в localStorage
// localStorage - встроенное в браузер хранилище ключ-значение
// Данные сохраняются даже после закрытия браузера
function saveBooksToStorage() {
// Преобразуем массив books в строку JSON
// JSON.stringify() - превращает объект JavaScript в строку JSON
localStorage.setItem('myLibraryBooks', JSON.stringify(books));
}
// Функция для загрузки книг из localStorage
function loadBooksFromStorage() {
// Получаем строку из localStorage по ключу 'myLibraryBooks'
const storedBooks = localStorage.getItem('myLibraryBooks');
// Проверяем, есть ли что-то в localStorage
if (storedBooks) {
// Преобразуем строку JSON обратно в массив JavaScript
// JSON.parse() - превращает строку JSON в объект JavaScript
books = JSON.parse(storedBooks);
}
// Если ничего нет, останется начальный массив books
}
// Вызываем функцию загрузки данных при загрузке скрипта
// Это нужно, чтобы восстановить данные при обновлении страницы
loadBooksFromStorage();