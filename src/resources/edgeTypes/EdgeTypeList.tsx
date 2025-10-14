import {
    List,
    Datagrid,
    TextField,
    EditButton,
    ShowButton,
    DeleteButton,
    SearchInput,
} from 'react-admin';

const edgeTypeFilters = [
    <SearchInput key="edge_type_name" name="edge_type_name" source="edge_type_name@ilike" alwaysOn placeholder="Search by name" />,
];

export const EdgeTypeList = () => (
    <List filters={edgeTypeFilters} sort={{ field: 'edge_type_id', order: 'ASC' }}>
        <Datagrid>
            <TextField source="edge_type_id" label="ID" />
            <TextField source="edge_type_name" label="Edge Type Name" />
            <ShowButton />
            <EditButton />
            <DeleteButton />
        </Datagrid>
    </List>
);
