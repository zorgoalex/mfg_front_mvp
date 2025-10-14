import {
    Show,
    SimpleShowLayout,
    TextField,
} from 'react-admin';

export const FilmTypeShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="film_type_id" label="ID" />
            <TextField source="film_type_name" label="Film Type Name" />
            <TextField source="ref_key_1c" label="1C Reference Key" />
        </SimpleShowLayout>
    </Show>
);
