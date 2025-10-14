import {
    List,
    Datagrid,
    TextField,
    EditButton,
    ShowButton,
    DeleteButton,
    SearchInput,
} from 'react-admin';

const paymentStatusFilters = [
    <SearchInput key="payment_status_name" name="payment_status_name" source="payment_status_name@ilike" alwaysOn placeholder="Search by name" />,
];

export const PaymentStatusList = () => (
    <List filters={paymentStatusFilters} sort={{ field: 'payment_status_id', order: 'ASC' }}>
        <Datagrid>
            <TextField source="payment_status_id" label="ID" />
            <TextField source="payment_status_name" label="Payment Status Name" />
            <ShowButton />
            <EditButton />
            <DeleteButton />
        </Datagrid>
    </List>
);
