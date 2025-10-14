import {
    List,
    Datagrid,
    TextField,
    ReferenceField,
    BooleanField,
    EditButton,
    ShowButton,
    DeleteButton,
    SearchInput,
} from 'react-admin';

const filmFilters = [
    <SearchInput key="film_name" name="film_name" source="film_name@ilike" alwaysOn placeholder="Search by name" />,
];

export const FilmList = () => (
    <List filters={filmFilters} sort={{ field: 'film_id', order: 'ASC' }}>
        <Datagrid>
            <TextField source="film_id" label="ID" />
            <TextField source="film_name" label="Film Name" />
            <ReferenceField source="film_vendor_id" reference="film_vendors" label="Film Vendor">
                <TextField source="film_vendor_name" />
            </ReferenceField>
            <ReferenceField source="film_type_id" reference="film_types" label="Film Type">
                <TextField source="film_type_name" />
            </ReferenceField>
            <BooleanField source="film_texture" label="Has Texture" />
            <ShowButton />
            <EditButton />
            <DeleteButton />
        </Datagrid>
    </List>
);
