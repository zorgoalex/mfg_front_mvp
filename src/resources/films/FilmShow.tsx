import {
    Show,
    SimpleShowLayout,
    TextField,
    ReferenceField,
    BooleanField,
} from 'react-admin';

export const FilmShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="film_id" label="ID" />
            <TextField source="film_name" label="Film Name" />
            <ReferenceField source="film_vendor_id" reference="film_vendors" label="Film Vendor">
                <TextField source="film_vendor_name" />
            </ReferenceField>
            <ReferenceField source="film_type_id" reference="film_types" label="Film Type">
                <TextField source="film_type_name" />
            </ReferenceField>
            <BooleanField source="film_texture" label="Has Texture" />
            <TextField source="ref_key_1c" label="1C Reference Key" />
        </SimpleShowLayout>
    </Show>
);
