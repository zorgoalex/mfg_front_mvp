import {
    List,
    Datagrid,
    TextField,
    EditButton,
    ShowButton,
    DeleteButton,
    SearchInput,
} from 'react-admin';

const supplierFilters = [
    <SearchInput key="name" name="name" source="name@ilike" alwaysOn placeholder="Search by name" />,
];

export const SupplierList = () => (
    <List filters={supplierFilters} sort={{ field: 'supplier_id', order: 'ASC' }}>
        <Datagrid>
            <TextField source="supplier_id" label="ID" />
            <TextField source="name" label="Supplier Name" />
            <TextField source="contact_person" label="Contact Person" />
            <TextField source="phone" label="Phone" />
            <ShowButton />
            <EditButton />
            <DeleteButton />
        </Datagrid>
    </List>
);
