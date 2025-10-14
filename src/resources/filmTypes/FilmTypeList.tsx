import {
    List,
    Datagrid,
    TextField,
    EditButton,
    ShowButton,
    DeleteButton,
    SearchInput,
} from 'react-admin';

const filmTypeFilters = [
    <SearchInput key="film_type_name" name="film_type_name" source="film_type_name@ilike" alwaysOn placeholder="Search by name" />,
];

export const FilmTypeList = () => (
    <List filters={filmTypeFilters} sort={{ field: 'film_type_id', order: 'ASC' }}>
        <Datagrid>
            <TextField source="film_type_id" label="ID" />
            <TextField source="film_type_name" label="Film Type Name" />
            <ShowButton />
            <EditButton />
            <DeleteButton />
        </Datagrid>
    </List>
);
