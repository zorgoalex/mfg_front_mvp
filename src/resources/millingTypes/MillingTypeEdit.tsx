import {
    Edit,
    SimpleForm,
    TextInput,
    NumberInput,
    required,
} from 'react-admin';

export const MillingTypeEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="milling_type_id" name="milling_type_id" label="ID" disabled />
            <TextInput
                source="milling_type_name"
                name="milling_type_name"
                label="Milling Type Name"
                validate={[required()]}
                fullWidth
            />
            <NumberInput
                source="cost_per_sqm"
                name="cost_per_sqm"
                label="Cost per m²"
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
