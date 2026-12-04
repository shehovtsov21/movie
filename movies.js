let movies = [
    {
        title: "Линия прибоя",
        year: 2023,
        genre: "Драма",
        rating: 8.2,
        poster: "posters/1.png",
        description: "После зимнего шторма смотритель маяка находит письмо, которое его отец так и не отправил.",
        watched: true,
        actors: ["Анна Левина", "Илья Берг", "Вера Орлова"]
    },
    {
        title: "Третий перрон",
        year: 2019,
        genre: "Детектив",
        rating: 7.5,
        poster: "posters/2.png",
        description: "Дежурная по станции замечает, что один пассажир каждый вечер встречает давно отменённый поезд.",
        watched: false,
        actors: ["Елена Мирная", "Павел Рудин", "Лев Соколов"]
    },
    {
        title: "Выше облаков",
        year: 2021,
        genre: "Приключения",
        rating: 8.4,
        poster: "posters/3.png",
        description: "Две сестры поднимаются к старой метеостанции, чтобы забрать последний журнал наблюдений матери.",
        watched: true,
        actors: ["Нина Ветрова", "Мария Полевая", "Олег Белый"]
    },
    {
        title: "Кассета на двоих",
        year: 2017,
        genre: "Мелодрама",
        rating: 7.3,
        poster: "posters/4.png",
        description: "Владелец музыкальной лавки пытается найти девушку, чей голос случайно записался поверх любимой песни.",
        watched: false,
        actors: ["Артём Рощин", "Лада Грекова", "Ирина Озерова"]
    },
    {
        title: "Полярный сигнал",
        year: 2024,
        genre: "Фантастика",
        rating: 8.6,
        poster: "posters/5.png",
        description: "Радист на полярной станции принимает прогнозы погоды, которые начинают сбываться с точностью до минуты.",
        watched: true,
        actors: ["Максим Лесной", "Алиса Ветрова", "Михаил Волков"]
    },
    {
        title: "Ключ от чердака",
        year: 2020,
        genre: "Детектив",
        rating: 7.8,
        poster: "posters/6.png",
        description: "Перед переездом школьник открывает забитый чердак и находит там макет своей улицы с лишним домом.",
        watched: false,
        actors: ["Денис Речин", "Ольга Рогова", "Иван Зуев"]
    },
    {
        title: "Вторая подача",
        year: 2022,
        genre: "Комедия",
        rating: 7.6,
        poster: "posters/7.png",
        description: "Бывшие напарники спустя двадцать лет выходят на корт и пытаются вспомнить хотя бы счёт.",
        watched: true,
        actors: ["Сергей Янков", "Пётр Луговой", "Нина Ветрова"]
    },
    {
        title: "Красный маршрут",
        year: 2018,
        genre: "Драма",
        rating: 7.9,
        poster: "posters/8.png",
        description: "В последний рабочий день водитель автобуса сворачивает с маршрута ради давней просьбы пассажира.",
        watched: false,
        actors: ["Олег Белый", "Зоя Ткач", "Роман Светлов"]
    },
    {
        title: "Тень на экране",
        year: 2025,
        genre: "Триллер",
        rating: 8.1,
        poster: "posters/9.png",
        description: "Во время реставрации немой ленты монтажёр замечает человека, который появляется в каждом кадре.",
        watched: false,
        actors: ["Лада Грекова", "Илья Берг", "Тимур Громов"]
    },
    {
        title: "Сад в ноябре",
        year: 2016,
        genre: "Комедия",
        rating: 7.2,
        poster: "posters/10.png",
        description: "Соседи спорят из-за старой яблони, пока неожиданное объявление о продаже двора не собирает их за одним столом.",
        watched: true,
        actors: ["Вера Орлова", "Павел Рудин", "Анна Левина"]
    }
];

let catalog = document.querySelector("#catalog");
let template = document.querySelector("#movie-template").innerHTML;
let sort = document.querySelector("#sort");
let filter = "all";

let watchedCount = 0;
let sum = 0;
for (let i = 0; i < movies.length; i++) {
    sum += movies[i].rating;
    if (movies[i].watched) watchedCount++;
}

let statsTemplate = document.querySelector("#stats-template").innerHTML;
document.querySelector("#stats").innerHTML = Mustache.render(statsTemplate, {
    total: movies.length,
    watchedCount: watchedCount,
    average: (sum / movies.length).toFixed(2)
});

function showMovies() {
    let list = [];
    for (let i = 0; i < movies.length; i++) {
        let movie = movies[i];
        if (filter === "all" || (filter === "watched" && movie.watched) ||
            (filter === "unwatched" && !movie.watched)) {
            list.push(movie);
        }
    }

    list.sort(function (a, b) {
        if (sort.value === "year") return b.year - a.year;
        if (sort.value === "rating") return b.rating - a.rating;
        return a.title.localeCompare(b.title, "ru");
    });

    catalog.innerHTML = Mustache.render(template, { movies: list });
}

let buttons = document.querySelectorAll("#filters button");
for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
        filter = this.dataset.filter;
        for (let j = 0; j < buttons.length; j++) {
            buttons[j].setAttribute("aria-pressed", buttons[j] === this);
        }
        showMovies();
    });
}

sort.addEventListener("change", showMovies);
showMovies();
