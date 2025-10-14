# CRM Фрезеровка - React Admin Frontend

Фронтенд приложение для управления заказами фрезеровки, построенное на React-Admin с интеграцией Postgrest API.

## Требования

- Node.js >= 18.x
- npm или yarn
- Postgrest API должен быть запущен на `http://localhost:3000`

## Установка

Зависимости уже установлены. Если нужно переустановить:

```bash
npm install
```

## Запуск в режиме разработки

```bash
npm run dev
```

Приложение будет доступно по адресу: `http://localhost:5173`

## Сборка для production

```bash
npm run build
```

Результат сборки будет в папке `dist/`

## Предварительный просмотр production сборки

```bash
npm run preview
```

## Структура проекта

```
src/
├── components/          # Переиспользуемые компоненты
├── resources/           # Ресурсы для каждой таблицы
│   ├── clients/        # Клиенты
│   ├── materials/      # Материалы
│   ├── millingTypes/   # Типы фрезеровки
│   ├── films/          # Пленки
│   └── orders/         # Заказы
├── providers/           # Data provider, auth provider
│   └── dataProvider.ts # Настройка Postgrest data provider
├── utils/               # Утилиты
├── App.tsx             # Главный компонент приложения
└── main.tsx            # Точка входа
```

## Конфигурация

### API URL

API URL настраивается в файле `src/providers/dataProvider.ts`:

```typescript
const config: IDataProviderConfig = {
    apiUrl: 'http://localhost:3000',
    // ...
};
```

### Primary Keys

Primary keys для всех таблиц настроены в `src/providers/dataProvider.ts`. При добавлении новых ресурсов не забудьте добавить их primary key в конфигурацию.

## Текущий статус

### ✅ Этап 1 завершен: Инициализация проекта

- [x] Инициализировано React приложение с Vite
- [x] Установлены зависимости (react-admin, @raphiniert/ra-data-postgrest)
- [x] Создана структура папок
- [x] Настроен базовый App.tsx с Admin компонентом
- [x] Настроен data provider для Postgrest

### Следующий этап: Реализация ресурсов

1. Clients (Клиенты)
2. Materials (Материалы)
3. Milling Types (Типы фрезеровки)
4. Films (Пленки)
5. Orders (Заказы)

## Полезные ссылки

- [React-Admin Documentation](https://marmelab.com/react-admin/documentation.html)
- [Postgrest Data Provider](https://github.com/raphiniert-com/ra-data-postgrest)
- [Vite Documentation](https://vitejs.dev/)

## Особенности

- Используется готовый data provider `@raphiniert/ra-data-postgrest`
- Поддержка фильтрации через операторы (@ilike, @eq, @gte, и т.д.)
- Настроена пагинация через Range заголовки
- TypeScript для типобезопасности
