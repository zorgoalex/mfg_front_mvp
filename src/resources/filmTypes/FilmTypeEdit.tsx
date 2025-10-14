import {
    Edit,
    SimpleForm,
    TextInput,
    required,
} from 'react-admin';

export const FilmTypeEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="film_type_id" name="film_type_id" label="ID" disabled />
            <TextInput
                source="film_type_name"
                name="film_type_name"
                label="Film Type Name"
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
