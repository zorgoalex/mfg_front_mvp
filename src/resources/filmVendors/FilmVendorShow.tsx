import {
    Show,
    SimpleShowLayout,
    TextField,
} from 'react-admin';

export const FilmVendorShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="film_vendor_id" label="ID" />
            <TextField source="film_vendor_name" label="Film Vendor Name" />
            <TextField source="ref_key_1c" label="1C Reference Key" />
        </SimpleShowLayout>
    </Show>
);
