import {
    Edit,
    SimpleForm,
    TextInput,
    required,
} from 'react-admin';

export const MaterialTypeEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="material_type_id" name="material_type_id" label="ID" disabled />
            <TextInput
                source="material_type_name"
                name="material_type_name"
                label="Material Type Name"
                validate={[required()]}
                fullWidth
            />
        </SimpleForm>
    </Edit>
);
