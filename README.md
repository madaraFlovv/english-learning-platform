<div align="center">

# Englishly

**Персональная платформа для изучения английского языка по уровням CEFR**

Учебный маршрут от A1 до C1 · интерактивные уроки · практика · проверка знаний · сохранение прогресса

[Открыть Englishly](https://madaraflovv-english-learning-platform-1779.twc1.net)

</div>

---

## О проекте

Englishly помогает изучать английский последовательно: пользователь проходит входную проверку уровня, получает доступ к соответствующему разделу программы, изучает темы и уроки, выполняет упражнения и отслеживает результаты в личном кабинете.

Программа построена по уровням **CEFR A1–C1** и включает 5 уровней, 20 тематических разделов и 62 урока. Теоретические материалы содержат объяснения на русском языке и примеры на английском.

## Возможности

- Регистрация, вход и защищённая пользовательская сессия.
- Входной тест из 20 вопросов с автоматическим определением уровня на сервере.
- Учебный маршрут A1, A2, B1, B2 и C1 с ограничением доступа к неподтверждённым уровням.
- Справочник грамматических тем с примерами и пояснениями.
- Уроки с теоретическими материалами и практическими заданиями.
- Проверки знаний по темам с сохранением результатов.
- Сохранение прогресса, лучших результатов и серии учебных дней.
- Личный кабинет с информацией об уровне и выполненных уроках.
- Адаптивный интерфейс, светлая и тёмная темы.

## Технологии

| Часть | Технологии |
| --- | --- |
| Frontend | React 19, TypeScript, Vite, React Router |
| Стили | CSS Modules, CSS variables |
| Backend | Node.js, TypeScript, Fastify 5 |
| Валидация | Zod |
| ORM | Prisma 7 |
| База данных | PostgreSQL (Neon) |
| Авторизация | HttpOnly cookies, серверные сессии |
| Проверки | GitHub Actions, ESLint, TypeScript, Node.js Test Runner |

## Архитектура

```text
Браузер
  └── React + TypeScript
        ├── Страницы и компоненты
        ├── Контекст авторизации и прогресса
        └── API-клиент
              │
              ▼
        Fastify API (/api/v1)
              ├── Авторизация и сессии
              ├── Учебная программа
              ├── Проверка уровня
              ├── Проверки знаний по темам
              ├── Прогресс пользователя
              └── Health / Readiness
                    │
                    ▼
              Prisma ORM
                    │
                    ▼
              PostgreSQL
```

База данных хранит пользователей, сессии, учебную программу, упражнения, результаты проверок и прогресс. Канонические материалы программы принадлежат backend (`backend/src/data`) и загружаются в базу командой seed. Frontend получает учебную программу только через API.

## Структура проекта

```text
english-learning-platform/
├── backend/
│   ├── prisma/             # Схема БД и миграции
│   ├── scripts/            # Заполнение учебной программы
│   └── src/
│       ├── config/         # Конфигурация окружения
│       ├── routes/         # API-маршруты
│       ├── utils/          # Авторизация и бизнес-логика
│       └── server.ts
├── frontend/
│   ├── src/
│   │   ├── app/            # Маршрутизация
│   │   ├── components/     # Общие компоненты
│   │   ├── context/        # Состояние приложения
│   │   ├── data/           # Вопросы входного теста без ключей ответов и начальное состояние
│   │   ├── pages/          # Страницы
│   │   ├── services/       # Работа с API
│   │   └── styles/         # Общие стили
│   └── vite.config.ts
└── README.md
```

## Локальный запуск

### Требования

- Node.js 24 или совместимая актуальная LTS-версия.
- npm.
- PostgreSQL. Для текущего развёртывания используется Neon.

### 1. Настройка backend

В терминале PowerShell:

```powershell
cd backend
npm ci
Copy-Item .env.example .env
```

Заполни `backend/.env`:

- `DATABASE_URL` — строка подключения к PostgreSQL для приложения.
- `DIRECT_URL` — прямое подключение к PostgreSQL для Prisma CLI и миграций.
- `FRONTEND_ORIGIN` — адрес frontend. Для локальной разработки оставь значения из примера.

Затем выполни:

```powershell
npm run db:generate
npx prisma migrate deploy
npm run db:seed
npm run dev
```

API будет доступен по адресу `http://localhost:3000`.

### 2. Настройка frontend

Открой второй терминал:

```powershell
cd frontend
npm ci
Copy-Item .env.example .env
npm run dev
```

Открой [http://localhost:5173](http://localhost:5173). В режиме разработки Vite перенаправляет запросы `/api` на локальный backend. Файл `frontend/.env.example` использует `/api/v1` для этого прокси.

### 3. Проверка состояния API

- [Health](https://madaraflovv-english-learning-platform-163e.twc1.net/api/v1/health)
- [Database readiness](https://madaraflovv-english-learning-platform-163e.twc1.net/api/v1/health/ready)

## Проверка проекта

Frontend:

```powershell
cd frontend
npm run build
npm run lint
```

Backend:

```powershell
cd backend
npm test
npm run build
```

GitHub Actions автоматически проверяет сборку frontend, ESLint, генерацию Prisma Client, backend-тесты и сборку backend при push в `main` или `develop`, а также при pull request в `main`.

## API

Базовый путь: `/api/v1`.

| Раздел | Основные маршруты |
| --- | --- |
| Авторизация | `/auth/register`, `/auth/login`, `/auth/logout`, `/auth/me` |
| Учебная программа | `/curriculum` |
| Прогресс | `/users/me/progress`, `/users/me/progress/current-level`, `/users/me/progress/lessons/:lessonId/attempts` |
| Проверка ответа упражнения | `/lessons/:lessonId/exercise-checks` |
| Входной тест | `/placement-tests/attempts` |
| Проверка темы | `/topics/:topicId/assessment-attempts` |
| Состояние API | `/health`, `/health/ready` |

## Безопасность и ограничения

- Пароли хешируются с помощью scrypt.
- Сессии используют случайные токены в HttpOnly cookies; в базе хранится хеш токена.
- Доступ к пользовательским данным определяется серверной сессией.
- Входной тест, проверки знаний по темам и практические задания уроков оцениваются на сервере; ключи ответов не отправляются в браузер.
- Публичный API учебной программы не возвращает правильные ответы упражнений.
- Backend проверяет доступ к уровню урока, принимает ответы вместо готового балла и атомарно сохраняет результат и streak.
- Секреты и реальные строки подключения не должны попадать в репозиторий.

## Production-конфигурация

Frontend и backend развёртываются отдельно. В production backend должен иметь явно заданный `FRONTEND_ORIGIN`; локальные адреса разрешаются только в development. Для production-сборки frontend используется `frontend/.env.production` с адресом backend API. При настройке проекта в Timeweb рекомендуется явно задать переменную сборки `VITE_API_BASE_URL=https://madaraflovv-english-learning-platform-163e.twc1.net/api/v1`; она имеет приоритет над файлом. Не указывай `localhost` в production.

В переменных окружения backend должны быть заданы `DATABASE_URL`, `DIRECT_URL` и `FRONTEND_ORIGIN=https://madaraflovv-english-learning-platform-1779.twc1.net`. `FRONTEND_ORIGIN` должен совпадать с origin опубликованного frontend, чтобы CORS и проверка Origin разрешали запросы браузера. После изменения frontend-переменной необходимо выполнить новую production-сборку и развернуть её.

## Развёрнутая версия

- **Frontend:** [Englishly](https://madaraflovv-english-learning-platform-1779.twc1.net)
- **Backend API:** [Englishly API](https://madaraflovv-english-learning-platform-163e.twc1.net)
- **Проверка базы данных:** [API readiness](https://madaraflovv-english-learning-platform-163e.twc1.net/api/v1/health/ready)

---

<div align="center">

**Englishly · Learn at your pace**

</div>
