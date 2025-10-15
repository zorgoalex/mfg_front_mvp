# CRM Фрезеровка - React Admin Frontend

<div align="center">

![React](https://img.shields.io/badge/React-19.2.0-61dafb?logo=react)
![React-Admin](https://img.shields.io/badge/React--Admin-5.12.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7.1.9-646cff?logo=vite)
![Status](https://img.shields.io/badge/Status-In%20Development-yellow)
![Progress](https://img.shields.io/badge/Progress-40%25-orange)

Фронтенд приложение для управления заказами фрезеровки, построенное на React-Admin с интеграцией Postgrest API.

[Документация](#документация) • [Установка](#установка) • [Использование](#использование) • [Архитектура](#архитектура) • [Статус проекта](#статус-проекта)

</div>

---

## Содержание

- [О проекте](#о-проекте)
- [Технологический стек](#технологический-стек)
- [Требования](#требования)
- [Установка](#установка)
- [Использование](#использование)
- [Конфигурация](#конфигурация)
- [Архитектура](#архитектура)
- [Реализованная функциональность](#реализованная-функциональность)
- [Статус проекта](#статус-проекта)
- [Roadmap](#roadmap)
- [Документация](#документация)
- [Известные проблемы](#известные-проблемы)
- [Contributing](#contributing)
- [License](#license)

---

## О проекте

CRM система для управления производством фрезерованных деталей, включающая:

- Управление клиентами и заказами
- Справочники материалов, пленок, типов обработки
- Просмотр статистики и финансовой информации
- Интеграция с 1C через ref_key

**Ключевые особенности:**

- Современный UI на базе Material-UI через React-Admin
- REST API интеграция с Postgrest
- Типобезопасность с TypeScript
- Быстрая разработка благодаря Vite

---

## Технологический стек

### Frontend

- **React 19.2.0** - UI библиотека
- **React-Admin 5.12.0** - Admin framework
- **TypeScript 5.9.3** - Типизация
- **Vite 7.1.9** - Build tool
- **Material-UI** - UI компоненты (включены в React-Admin)

### Backend Integration

- **Postgrest** - REST API для PostgreSQL
- **@raphiniert/ra-data-postgrest 2.5.1** - Data provider для React-Admin

### Database

- **PostgreSQL 10.2** - База данных
- **Postgrest API** - REST интерфейс на `http://localhost:3000`

---

## Требования

### Системные требования

- **Node.js** >= 18.x
- **npm** >= 9.x или **yarn** >= 1.22.x
- **PostgreSQL** >= 10.2
- **Postgrest** API сервер

### Запущенные сервисы

- Postgrest API на `http://localhost:3000`
- PostgreSQL БД с применёнными миграциями из `ai_docs/`

---

## Установка

### 1. Клонирование репозитория

```bash
git clone https://github.com/zorgoalex/mfg_front_mvp.git
cd front_React-Admin_v1
```

### 2. Установка зависимостей

```bash
npm install
```

### 3. Настройка переменных окружения

Создайте файл `.env` в корне проекта:

```env
# API Configuration
VITE_API_URL=http://localhost:3000
VITE_API_TOKEN=your_bearer_token_here
```

**Получение токена:**

Для получения Bearer токена обратитесь к администратору Postgrest или используйте JWT токен из настроек Postgrest.

### 4. Проверка подключения к БД

Убедитесь, что Postgrest API запущен и доступен:

```bash
curl http://localhost:3000/clients
```

---

## Использование

### Режим разработки

```bash
npm run dev
```

Приложение будет доступно по адресу: **http://localhost:5173**

### Сборка для production

```bash
npm run build
```

Результат сборки будет в папке `dist/`

### Предварительный просмотр production сборки

```bash
npm run preview
```

### Доступные команды

| Команда | Описание |
|---------|----------|
| `npm run dev` | Запуск dev сервера на порту 5173 |
| `npm run build` | Сборка для production (TypeScript + Vite) |
| `npm run preview` | Просмотр production сборки |

---

## Конфигурация

### Data Provider

Конфигурация находится в `src/providers/dataProvider.ts`:

```typescript
const config: IDataProviderConfig = {
    apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:3000',
    httpClient: httpClient, // с Bearer token авторизацией
    defaultListOp: 'eq',
    primaryKeys: new Map([
        ['clients', ['client_id']],
        ['materials', ['material_id']],
        // ... и другие таблицы
    ]),
    schema: defaultSchema
};
```

### Авторизация

HTTP клиент автоматически добавляет Bearer токен к каждому запросу:

```typescript
const httpClient = (url: string, options: any = {}) => {
    const token = import.meta.env.VITE_API_TOKEN;
    options.headers.set('Authorization', `Bearer ${token}`);
    return fetchUtils.fetchJson(url, options);
};
```

### Primary Keys

При добавлении новых ресурсов, добавьте их в `primaryKeys` map:

```typescript
primaryKeys: new Map([
    ['new_table', ['new_table_id']],
]),
```

---

## Архитектура

### Структура проекта

```
front_React-Admin_v1/
├── src/
│   ├── components/                       # Переиспользуемые компоненты
│   ├── resources/                        # Ресурсы для каждой таблицы
│   │   ├── clients/                     # CRUD для клиентов
│   │   │   ├── ClientList.tsx
│   │   │   ├── ClientEdit.tsx
│   │   │   ├── ClientCreate.tsx
│   │   │   ├── ClientShow.tsx
│   │   │   └── index.ts
│   │   ├── materials/                   # CRUD для материалов
│   │   ├── materialTypes/               # Справочник типов материалов
│   │   ├── vendors/                     # Справочник вендоров
│   │   ├── suppliers/                   # Справочник поставщиков
│   │   ├── millingTypes/                # Справочник типов фрезеровки
│   │   ├── films/                       # CRUD для пленок
│   │   ├── filmTypes/                   # Справочник типов пленок
│   │   ├── filmVendors/                 # Справочник вендоров пленок
│   │   ├── edgeTypes/                   # Справочник типов обката
│   │   ├── orderStatuses/               # Справочник статусов заказов
│   │   ├── paymentStatuses/             # Справочник статусов оплаты
│   │   └── orders/                      # Просмотр заказов (частично)
│   │       ├── OrderList.tsx            # ✅ Список заказов
│   │       ├── OrderShow.tsx            # ✅ Детальный просмотр
│   │       ├── OrderEdit.tsx            # ❌ НЕ РЕАЛИЗОВАНО
│   │       └── OrderCreate.tsx          # ❌ НЕ РЕАЛИЗОВАНО
│   ├── providers/
│   │   └── dataProvider.ts              # Настройка Postgrest provider
│   ├── utils/                            # Утилиты
│   ├── App.tsx                          # Главный компонент с Admin
│   └── main.tsx                         # Точка входа
├── index.html                            # HTML шаблон
├── vite.config.ts                       # Конфигурация Vite
├── tsconfig.json                        # Конфигурация TypeScript
├── package.json                         # Зависимости и скрипты
└── README.md                            # Этот файл
```

### Паттерны кодирования

#### 1. Фильтры с Postgrest операторами

```tsx
const clientFilters = [
    // Case-insensitive поиск
    <SearchInput source="client_name@ilike" alwaysOn />,
    // Точное совпадение
    <TextInput source="client_id@eq" label="ID" />,
];
```

**Доступные операторы:**
- `@eq` - равно
- `@ilike` - case-insensitive LIKE
- `@like` - case-sensitive LIKE
- `@gte` - больше или равно
- `@lte` - меньше или равно
- `@gt` - больше
- `@lt` - меньше

#### 2. ReferenceInput для связанных таблиц

```tsx
<ReferenceInput source="material_type_id" reference="material_types">
    <SelectInput
        name="material_type_id"
        optionText="material_type_name"
        validate={[required()]}
    />
</ReferenceInput>
```

**Важно:** Атрибут `name` должен совпадать с `source` для корректной работы форм.

#### 3. ReferenceManyField для отображения связанных данных

```tsx
<ReferenceManyField reference="client_phones" target="client_id">
    <Datagrid bulkActionButtons={false}>
        <TextField source="phone_number" />
    </Datagrid>
</ReferenceManyField>
```

#### 4. Работа с Views (READ-ONLY)

```tsx
// Для списка и просмотра - используем VIEW
<Resource
    name="orders_view"
    list={OrderList}
    show={OrderShow}
/>

// Для создания и редактирования - используем таблицу
<Resource
    name="orders"
    edit={OrderEdit}
    create={OrderCreate}
/>
```

---

## Реализованная функциональность

### ✅ Завершено (40% проекта)

#### Справочники (12/12)

| Ресурс | List | Edit | Create | Show | Особенности |
|--------|------|------|--------|------|-------------|
| **Clients** | ✅ | ✅ | ✅ | ✅ | Фильтры, ReferenceManyField для телефонов |
| **Materials** | ✅ | ✅ | ✅ | ✅ | ReferenceInput: material_types, vendors, suppliers |
| **Material Types** | ✅ | ✅ | ✅ | ✅ | Простой справочник |
| **Vendors** | ✅ | ✅ | ✅ | ✅ | Простой справочник |
| **Suppliers** | ✅ | ✅ | ✅ | ✅ | Простой справочник |
| **Milling Types** | ✅ | ✅ | ✅ | ✅ | С полем cost_per_sqm |
| **Films** | ✅ | ✅ | ✅ | ✅ | ReferenceInput: film_types, film_vendors |
| **Film Types** | ✅ | ✅ | ✅ | ✅ | Простой справочник |
| **Film Vendors** | ✅ | ✅ | ✅ | ✅ | Простой справочник |
| **Edge Types** | ✅ | ✅ | ✅ | ✅ | Простой справочник |
| **Order Statuses** | ✅ | ✅ | ✅ | ✅ | Справочник статусов |
| **Payment Statuses** | ✅ | ✅ | ✅ | ✅ | Справочник статусов |

#### Заказы (частично)

| Функционал | Статус | Компонент |
|------------|--------|-----------|
| Список заказов | ✅ | OrderList.tsx |
| Детальный просмотр | ✅ | OrderShow.tsx (4 вкладки) |
| Редактирование заказа | ❌ | **НЕ РЕАЛИЗОВАНО** |
| Создание заказа | ❌ | **НЕ РЕАЛИЗОВАНО** |

#### Инфраструктура

- ✅ Vite + React + TypeScript проект
- ✅ Data Provider для Postgrest
- ✅ Bearer токен авторизация
- ✅ Primary keys для всех таблиц
- ✅ Фильтрация с операторами Postgrest
- ✅ Пагинация через Range headers

---

## Статус проекта

### Метрики выполнения

| Метрика | Значение |
|---------|----------|
| **Всего этапов** | 9 |
| **Завершено этапов** | 4 |
| **Прогресс** | 40% |
| **Ресурсов реализовано** | 12/12 справочников |
| **Критичных функций MVP** | 2/5 |

### Завершенные этапы

- ✅ **Этап 0:** Планирование
- ✅ **Этап 1:** Инициализация проекта
- ✅ **Этап 2:** Data Provider для Postgrest
- ✅ **Этап 3-6:** Реализация справочников (Clients, Materials, Films, и др.)

### Текущие работы

- 🔄 **Этап 7:** Реализация ресурса Orders (частично - только просмотр)

### Планируется

- ⏳ **Этап 8:** Дополнительные улучшения (Dashboard, меню, темизация)
- ⏳ **Этап 9:** Документация и деплой

---

## Roadmap

### Критично для MVP

#### 1. Редактирование и создание заказов 🔴 HIGH PRIORITY

**Проблема:** Пользователи могут только просматривать заказы.

**Задачи:**
- [ ] Создать `OrderEdit.tsx` для редактирования заказов
- [ ] Создать `OrderCreate.tsx` для создания заказов
- [ ] Добавить ReferenceInput для всех связей:
  - [ ] clients
  - [ ] order_statuses, payment_statuses
  - [ ] materials, films, milling_types, edge_types
  - [ ] users (manager)
- [ ] Реализовать автоматический расчет стоимости
- [ ] Добавить валидацию обязательных полей
- [ ] Поддержка загрузки/ввода ссылок на файлы

**Важно:** Использовать таблицу `orders` (не `orders_view`)!

#### 2. Работа с деталями заказов

**Задачи:**
- [ ] Создать CRUD для `order_details`
- [ ] Интегрировать в `OrderShow` через ReferenceManyField
- [ ] Добавить возможность добавления деталей при создании заказа

### Желательно для MVP

#### 3. Dashboard и аналитика

**Задачи:**
- [ ] Статистика по заказам
- [ ] График заказов по статусам
- [ ] Последние заказы
- [ ] Финансовые показатели

#### 4. UX улучшения

**Задачи:**
- [ ] Группировка меню по категориям
- [ ] Иконки для каждого ресурса
- [ ] Кастомная тема (цвета, логотип)
- [ ] Кастомные уведомления об ошибках

#### 5. Оптимизация

**Задачи:**
- [ ] Lazy loading для компонентов
- [ ] Кэширование запросов
- [ ] Обработка сетевых ошибок

### После MVP

- [ ] Работа с платежами
- [ ] Интеграция с 1C через ref_key
- [ ] Роли и права доступа
- [ ] Печатные формы
- [ ] Экспорт данных
- [ ] Мобильная версия

---

## Документация

### Внешние ресурсы

- [React-Admin Documentation](https://marmelab.com/react-admin/documentation.html)
- [Postgrest Data Provider](https://github.com/raphiniert-com/ra-data-postgrest)
- [Postgrest API Documentation](https://postgrest.org/)
- [Vite Documentation](https://vitejs.dev/)
- [Material-UI Documentation](https://mui.com/)

### Примеры кода

#### Создание простого ресурса

См. `src/resources/clients/` - полный пример с фильтрами и валидацией.

#### Работа со связанными таблицами

См. `src/resources/materials/` - пример с ReferenceInput и ReferenceField.

#### Просмотр с вкладками

См. `src/resources/orders/OrderShow.tsx` - пример TabbedShowLayout.

---

## Известные проблемы

### 🔴 Критичные

#### 1. Отсутствие создания/редактирования заказов

**Описание:** Реализована только функциональность просмотра заказов через `orders_view`. Отсутствуют компоненты `OrderEdit.tsx` и `OrderCreate.tsx`.

**Влияние:** Блокирует основную функциональность MVP. Пользователи не могут создавать и редактировать заказы.

**Обходной путь:** Редактирование через прямой доступ к БД.

**Статус:** Запланировано к реализации.

### ⚠️ Средние

#### 2. Отсутствие работы с деталями заказов

**Описание:** Нет интерфейса для работы с `order_details`.

**Влияние:** Невозможно управлять деталями заказа из интерфейса.

**Статус:** В планах после реализации OrderEdit/OrderCreate.

#### 3. Отсутствие Dashboard

**Описание:** Стартовая страница показывает только список ресурсов.

**Влияние:** Нет общей картины по заказам и финансам.

**Статус:** Запланировано на Этап 8.

### ℹ️ Низкий приоритет

#### 4. Стандартное меню без группировки

**Описание:** Все ресурсы в одном списке без группировки и иконок.

**Влияние:** Менее удобная навигация.

**Статус:** Запланировано на Этап 8.

---

## Технические особенности

### Views vs Tables в Postgrest

**Проблема:** `orders_view` - это PostgreSQL VIEW (только чтение), но React-Admin требует возможность записи для edit/create.

**Решение:**
```tsx
// Два отдельных ресурса:
<Resource name="orders_view" list={OrderList} show={OrderShow} />
<Resource name="orders" edit={OrderEdit} create={OrderCreate} />
```

### Обязательные атрибуты name

**Проблема:** Браузерные ошибки блокировали сохранение форм без `name` атрибутов.

**Решение:** Все поля ввода должны иметь атрибут `name`, совпадающий с `source`:

```tsx
<TextInput
    source="client_name"
    name="client_name"  // ← обязательно!
    validate={[required()]}
/>
```

### Фильтрация с Postgrest

Postgrest использует специальные операторы в query string. React-Admin поддерживает их через суффикс `@`:

```tsx
// Превращается в: ?client_name=ilike.*searchterm*
<SearchInput source="client_name@ilike" />

// Превращается в: ?order_id=eq.123
<TextInput source="order_id@eq" />
```

---

## Contributing

### Процесс разработки

1. Создайте feature branch от `main`:
   ```bash
   git checkout -b feature/order-edit-form
   ```

2. Внесите изменения и протестируйте локально

3. Убедитесь, что TypeScript проверки проходят:
   ```bash
   npm run build
   ```

4. Создайте Pull Request с описанием изменений

### Стандарты кода

- Используйте TypeScript для всех новых компонентов
- Следуйте паттернам из существующих ресурсов
- Добавляйте `name` атрибуты ко всем полям ввода
- Используйте React-Admin компоненты вместо нативных HTML

### Обновление документации

При реализации новых этапов обновите:
- `ai_docs/React-Admin_MVP_Implementation.md` - статус реализации
- Этот `README.md` - если изменилась архитектура или добавлена функциональность

---

## Контакты и поддержка

- **GitHub Repository:** [zorgoalex/mfg_front_mvp](https://github.com/zorgoalex/mfg_front_mvp)
- **Issues:** [GitHub Issues](https://github.com/zorgoalex/mfg_front_mvp/issues)

---

## License

[Добавьте информацию о лицензии]

---

## Changelog

### [Unreleased]

#### Added
- Детальная документация проекта в README.md
- Анализ текущего состояния проекта

#### In Progress
- Реализация OrderEdit и OrderCreate (Этап 7)

### v0.4.0 - 2025-10-14

#### Added
- Реализованы все справочники (12 ресурсов)
- OrderList и OrderShow для просмотра заказов
- ReferenceManyField для отображения телефонов клиентов

#### Fixed
- Критическая ошибка с missing name attributes в формах

### v0.2.0 - 2025-10-14

#### Added
- Data Provider для Postgrest
- Bearer token авторизация
- Primary keys конфигурация

### v0.1.0 - 2025-10-14

#### Added
- Инициализация проекта с Vite + React + TypeScript
- Базовая структура папок
- React-Admin интеграция

---

<div align="center">

**[⬆ Наверх](#crm-фрезеровка---react-admin-frontend)**

Made with ❤️ using React-Admin

</div>
