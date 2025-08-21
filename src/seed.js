import "dotenv/config";
import mongoose from "mongoose";
import Author from "./models/Author.js";
import Book from "./models/Book.js";

const uri = process.env.MONGODB_URI;

const authors = [
  { name: "Джордж Оруэлл", country: "GB" },
  { name: "Фрэнсис Скотт Фицджеральд", country: "US" },
  { name: "Джером Сэлинджер", country: "US" },
  { name: "Харпер Ли", country: "US" },
  { name: "Джон Стейнбек", country: "US" },
  { name: "Эрнест Хемингуэй", country: "US" },
  { name: "Уильям Фолкнер", country: "US" },
  { name: "Джек Керуак", country: "US" },
  { name: "Владимир Набоков", country: "RU" },
  { name: "Михаил Булгаков", country: "RU" },
  { name: "Александр Солженицын", country: "RU" },
  { name: "Борис Пастернак", country: "RU" },
  { name: "Виктор Пелевин", country: "RU" },
  { name: "Габриэль Гарсиа Маркес", country: "CO" },
  { name: "Хорхе Луис Борхес", country: "AR" },
  { name: "Пауло Коэльо", country: "BR" },
  { name: "Альбер Камю", country: "FR" },
  { name: "Жан-Поль Сартр", country: "FR" },
  { name: "Франц Кафка", country: "CZ" },
  { name: "Герман Гессе", country: "DE" },
  { name: "Томас Манн", country: "DE" },
  { name: "Джоан Роулинг", country: "GB" },
  { name: "Джон Толкин", country: "GB" },
  { name: "Рэй Брэдбери", country: "US" },
  { name: "Курт Воннегут", country: "US" },
  { name: "Джозеф Хеллер", country: "US" },
  { name: "Уильям Голдинг", country: "GB" },
  { name: "Антуан де Сент-Экзюпери", country: "FR" },
  { name: "Умберто Эко", country: "IT" },
  { name: "Милан Кундера", country: "CZ" },
  { name: "Орхан Памук", country: "TR" },
  { name: "Харуки Мураками", country: "JP" },
  { name: "Джон Максвелл Кутзее", country: "ZA" },
];

const booksByAuthor = {
  "Джордж Оруэлл": ["1984", "Скотный двор"],
  "Фрэнсис Скотт Фицджеральд": ["Великий Гэтсби", "Ночь нежна"],
  "Джером Сэлинджер": ["Над пропастью во ржи"],
  "Харпер Ли": ["Убить пересмешника"],
  "Джон Стейнбек": ["Гроздья гнева", "О мышах и людях"],
  "Эрнест Хемингуэй": [
    "Старик и море",
    "Прощай, оружие",
    "По ком звонит колокол",
  ],
  "Уильям Фолкнер": ["Звук и ярость", "Свет в августе"],
  "Джек Керуак": ["В дороге", "Бродяги Дхармы"],
  "Владимир Набоков": ["Лолита", "Дар"],
  "Михаил Булгаков": ["Мастер и Маргарита", "Собачье сердце"],
  "Александр Солженицын": ["Архипелаг ГУЛАГ", "Один день Ивана Денисовича"],
  "Борис Пастернак": ["Доктор Живаго"],
  "Виктор Пелевин": ["Чапаев и Пустота", "Generation «П»"],
  "Габриэль Гарсиа Маркес": ["Сто лет одиночества", "Любовь во время чумы"],
  "Хорхе Луис Борхес": ["Алеф", "Вымышленные истории"],
  "Пауло Коэльо": ["Алхимик", "Вероника решает умереть"],
  "Альбер Камю": ["Чума", "Посторонний"],
  "Жан-Поль Сартр": ["Тошнота"],
  "Франц Кафка": ["Процесс", "Замок"],
  "Герман Гессе": ["Степной волк", "Сиддхартха"],
  "Томас Манн": ["Волшебная гора", "Будденброки"],
  "Джоан Роулинг": [
    "Гарри Поттер и философский камень",
    "Гарри Поттер и узник Азкабана",
  ],
  "Джон Толкин": ["Властелин колец", "Хоббит"],
  "Рэй Брэдбери": ["451 градус по Фаренгейту", "Марсианские хроники"],
  "Курт Воннегут": ["Бойня номер пять", "Колыбель для кошки"],
  "Джозеф Хеллер": ["Уловка-22"],
  "Уильям Голдинг": ["Повелитель мух"],
  "Антуан де Сент-Экзюпери": ["Маленький принц"],
  "Умберто Эко": ["Имя розы", "Маятник Фуко"],
  "Милан Кундера": ["Невыносимая легкость бытия"],
  "Орхан Памук": ["Снег", "Меня зовут Красный"],
  "Харуки Мураками": ["Норвежский лес", "Кафка на пляже"],
  "Джон Максвелл Кутзее": ["В ожидании варваров", "Жизнь и время Михаэла К."],
};

async function seed() {
  try {
    await mongoose.connect(uri);

    await Book.deleteMany({});
    await Author.deleteMany({});

    const createdAuthors = await Author.insertMany(authors);
    const authorMap = new Map(createdAuthors.map((a) => [a.name, a._id]));

    const booksToCreate = [];
    for (const [authorName, titles] of Object.entries(booksByAuthor)) {
      const authorId = authorMap.get(authorName);
      if (authorId) {
        for (const title of titles) {
          booksToCreate.push({ title, author: authorId });
        }
      }
    }

    const createdBooks = await Book.insertMany(booksToCreate);

    console.log(`Authors: ${createdAuthors.length}`);
    console.log(`Books: ${createdBooks.length}`);
  } catch (error) {
    console.error("Seed error:", error.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

seed();
