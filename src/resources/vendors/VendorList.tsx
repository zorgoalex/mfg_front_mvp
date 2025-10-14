import {
    List,
    Datagrid,
    TextField,
    EditButton,
    ShowButton,
    DeleteButton,
    SearchInput,
} from 'react-admin';

const vendorFilters = [
    <SearchInput key="vendor_name" name="vendor_name" source="vendor_name@ilike" alwaysOn placeholder="Search by name" />,
];

export const VendorList = () => (
    <List filters={vendorFilters} sort={{ field: 'vendor_id', order: 'ASC' }}>
        <Datagrid>
            <TextField source="vendor_id" label="ID" />
            <TextField source="vendor_name" label="Vendor Name" />
            <ShowButton />
            <EditButton />
            <DeleteButton />
        </Datagrid>
    </List>
);
