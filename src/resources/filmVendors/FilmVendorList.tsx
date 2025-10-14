import {
    List,
    Datagrid,
    TextField,
    EditButton,
    ShowButton,
    DeleteButton,
    SearchInput,
} from 'react-admin';

const filmVendorFilters = [
    <SearchInput key="film_vendor_name" name="film_vendor_name" source="film_vendor_name@ilike" alwaysOn placeholder="Search by name" />,
];

export const FilmVendorList = () => (
    <List filters={filmVendorFilters} sort={{ field: 'film_vendor_id', order: 'ASC' }}>
        <Datagrid>
            <TextField source="film_vendor_id" label="ID" />
            <TextField source="film_vendor_name" label="Film Vendor Name" />
            <ShowButton />
            <EditButton />
            <DeleteButton />
        </Datagrid>
    </List>
);
