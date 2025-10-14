import {
    Edit,
    SimpleForm,
    TextInput,
    required,
} from 'react-admin';

export const EdgeTypeEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="edge_type_id" name="edge_type_id" label="ID" disabled />
            <TextInput
                source="edge_type_name"
                name="edge_type_name"
                label="Edge Type Name"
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
