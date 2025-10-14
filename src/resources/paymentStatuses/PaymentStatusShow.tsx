import {
    Show,
    SimpleShowLayout,
    TextField,
} from 'react-admin';

export const PaymentStatusShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="payment_status_id" label="ID" />
            <TextField source="payment_status_name" label="Payment Status Name" />
            <TextField source="ref_key_1c" label="1C Reference Key" />
        </SimpleShowLayout>
    </Show>
);
