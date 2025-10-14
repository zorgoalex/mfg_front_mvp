import {
    Create,
    SimpleForm,
    TextInput,
    required,
} from 'react-admin';

export const FilmVendorCreate = () => (
    <Create>
        <SimpleForm>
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
    </Create>
);
