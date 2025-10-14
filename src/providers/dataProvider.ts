import postgrestRestProvider, { IDataProviderConfig, defaultSchema } from '@raphiniert/ra-data-postgrest';
import { fetchUtils } from 'react-admin';

// Кастомный HTTP клиент с Bearer токеном авторизации
const httpClient = (url: string, options: any = {}) => {
    const token = import.meta.env.VITE_API_TOKEN;
    if (!options.headers) {
        options.headers = new Headers({ Accept: 'application/json' });
    }
    // Добавляем Bearer токен для авторизации в Postgrest
    options.headers.set('Authorization', `Bearer ${token}`);
    return fetchUtils.fetchJson(url, options);
};

// Конфигурация для Postgrest data provider
const config: IDataProviderConfig = {
    apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:3000',
    httpClient: httpClient,
    defaultListOp: 'eq',
    primaryKeys: new Map([
        // Справочники
        ['clients', ['client_id']],
        ['client_phones', ['phone_id']],
        ['materials', ['material_id']],
        ['material_types', ['material_type_id']],
        ['milling_types', ['milling_type_id']],
        ['films', ['film_id']],
        ['film_types', ['film_type_id']],
        ['film_vendors', ['film_vendor_id']],
        ['edge_types', ['edge_type_id']],
        ['suppliers', ['supplier_id']],
        ['vendors', ['vendor_id']],
        // Заказы и детали
        ['orders', ['order_id']],
        ['orders_view', ['order_id']],
        ['order_details', ['detail_id']],
        ['details_of_order', ['detail_id']],
        // Статусы
        ['order_statuses', ['order_status_id']],
        ['payment_statuses', ['payment_status_id']],
        ['production_statuses', ['production_status_id']],
        ['payment_types', ['type_paid_id']],
        // Платежи
        ['payments', ['payment_id']],
        // Пользователи и роли
        ['users', ['user_id']],
        ['roles', ['role_id']],
        ['employees', ['employee_id']],
    ]),
    schema: defaultSchema
};

export const dataProvider = postgrestRestProvider(config);
