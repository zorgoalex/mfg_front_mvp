import {
    List,
    Datagrid,
    TextField,
    EditButton,
    ShowButton,
    DeleteButton,
    SearchInput,
} from 'react-admin';

const materialTypeFilters = [
    <SearchInput key="material_type_name" name="material_type_name" source="material_type_name@ilike" alwaysOn placeholder="Search by name" />,
];

export const MaterialTypeList = () => (
    <List filters={materialTypeFilters} sort={{ field: 'material_type_id', order: 'ASC' }}>
        <Datagrid>
            <TextField source="material_type_id" label="ID" />
            <TextField source="material_type_name" label="Material Type Name" />
            <ShowButton />
            <EditButton />
            <DeleteButton />
        </Datagrid>
    </List>
);
