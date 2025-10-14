import {
    List,
    Datagrid,
    TextField,
    NumberField,
    EditButton,
    ShowButton,
    DeleteButton,
    SearchInput,
} from 'react-admin';

const millingTypeFilters = [
    <SearchInput key="milling_type_name" name="milling_type_name" source="milling_type_name@ilike" alwaysOn placeholder="Search by name" />,
];

export const MillingTypeList = () => (
    <List filters={millingTypeFilters} sort={{ field: 'milling_type_id', order: 'ASC' }}>
        <Datagrid>
            <TextField source="milling_type_id" label="ID" />
            <TextField source="milling_type_name" label="Milling Type Name" />
            <NumberField source="cost_per_sqm" label="Cost per m²" />
            <ShowButton />
            <EditButton />
            <DeleteButton />
        </Datagrid>
    </List>
);
