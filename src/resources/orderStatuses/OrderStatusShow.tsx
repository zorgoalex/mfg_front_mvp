import {
    Show,
    SimpleShowLayout,
    TextField,
} from 'react-admin';

export const OrderStatusShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="order_status_id" label="ID" />
            <TextField source="order_status_name" label="Order Status Name" />
            <TextField source="ref_key_1c" label="1C Reference Key" />
        </SimpleShowLayout>
    </Show>
);
