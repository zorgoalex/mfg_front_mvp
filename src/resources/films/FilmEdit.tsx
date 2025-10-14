import {
    Edit,
    SimpleForm,
    TextInput,
    ReferenceInput,
    SelectInput,
    BooleanInput,
    required,
} from 'react-admin';

export const FilmEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="film_id" name="film_id" label="ID" disabled />
            <TextInput
                source="film_name"
                name="film_name"
                label="Film Name"
                validate={[required()]}
                fullWidth
            />
            <ReferenceInput
                source="film_vendor_id"
                reference="film_vendors"
                label="Film Vendor"
            >
                <SelectInput
                    name="film_vendor_id"
                    optionText="film_vendor_name"
                    validate={[required()]}
                />
            </ReferenceInput>
            <ReferenceInput
                source="film_type_id"
                reference="film_types"
                label="Film Type"
            >
                <SelectInput
                    name="film_type_id"
                    optionText="film_type_name"
                    validate={[required()]}
                />
            </ReferenceInput>
            <BooleanInput
                source="film_texture"
                name="film_texture"
                label="Has Texture"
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
