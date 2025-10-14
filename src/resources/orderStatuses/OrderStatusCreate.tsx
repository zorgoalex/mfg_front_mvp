import {
    Create,
    SimpleForm,
    TextInput,
    required,
} from 'react-admin';

export const OrderStatusCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput
                source="order_status_name"
                name="order_status_name"
                label="Order Status Name"
                validate={[required()]}
                fullWidth
            />
            <TextInput
                source="ref_key_1c"
                name="ref_key_1c"
                label="1C Reference Key"
                fullWidth
            />
        </SimpleForm>
    </Create>
);
