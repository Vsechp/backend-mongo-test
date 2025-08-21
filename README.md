# Backend MongoDB Test

## Установка

```bash
npm install
```

## Настройка

Копируем `.env.example` в `.env`:
```bash
cp .env.example .env
```

## Запуск

```bash
docker-compose up -d
npm run seed
npm run dev
```

## API

### GET /api/books?page=1

```bash
curl "http://localhost:3000/api/books?page=1"
```

```json
{
  "books": [
    {
      "_id": "68a75670a205c38f6177b0d0",
      "title": "1984",
      "author": "68a75670a205c38f6177b0ac",
      "authorName": "Джордж Оруэлл"
    }
  ],
  "pagesCount": 13,
  "totalCount": 62
}
```
