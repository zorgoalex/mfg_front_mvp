import {
    Edit,
    SimpleForm,
    TextInput,
    required,
} from 'react-admin';

export const FilmVendorEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="film_vendor_id" name="film_vendor_id" label="ID" disabled />
            <TextInput
                source="film_vendor_name"
                name="film_vendor_name"
                label="Film Vendor Name"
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
