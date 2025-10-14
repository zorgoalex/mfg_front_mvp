import {
    Edit,
    SimpleForm,
    TextInput,
    required,
} from 'react-admin';

export const PaymentStatusEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="payment_status_id" name="payment_status_id" label="ID" disabled />
            <TextInput
                source="payment_status_name"
                name="payment_status_name"
                label="Payment Status Name"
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
    </Edit>
);
