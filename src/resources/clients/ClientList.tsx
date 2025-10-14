import {
    List,
    Datagrid,
    TextField,
    EditButton,
    ShowButton,
    DeleteButton,
    SearchInput,
    TextInput,
} from 'react-admin';

const clientFilters = [
    <SearchInput key="client_name" name="client_name" source="client_name@ilike" alwaysOn placeholder="Search by name" />,
    <TextInput key="client_id" name="client_id" source="client_id@eq" label="ID" />,
];

export const ClientList = () => (
    <List filters={clientFilters} sort={{ field: 'client_id', order: 'DESC' }}>
        <Datagrid>
            <TextField source="client_id" label="ID" />
            <TextField source="client_name" label="Client Name" />
            <TextField source="ref_key_1c" label="1C Reference Key" />
            <ShowButton />
            <EditButton />
            <DeleteButton />
        </Datagrid>
    </List>
);
