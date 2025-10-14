import {
    Edit,
    SimpleForm,
    TextInput,
    required,
} from 'react-admin';

export const ClientEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="client_id" name="client_id" label="ID" disabled />
            <TextInput
                source="client_name"
                name="client_name"
                label="Client Name"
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
