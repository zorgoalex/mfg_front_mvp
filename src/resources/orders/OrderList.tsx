import {
    List,
    Datagrid,
    TextField,
    DateField,
    NumberField,
    ShowButton,
    SearchInput,
    TextInput,
} from 'react-admin';

const orderFilters = [
    <SearchInput key="order_name" name="order_name" source="order_name@ilike" alwaysOn placeholder="Search by order name" />,
    <SearchInput key="client_name" name="client_name" source="client_name@ilike" placeholder="Search by client" />,
    <TextInput key="order_status_name" name="order_status_name" source="order_status_name@ilike" label="Order Status" />,
    <TextInput key="payment_status_name" name="payment_status_name" source="payment_status_name@ilike" label="Payment Status" />,
];

export const OrderList = () => (
    <List
        filters={orderFilters}
        sort={{ field: 'order_id', order: 'DESC' }}
        resource="orders_view"
    >
        <Datagrid>
            <TextField source="order_id" label="ID" />
            <TextField source="order_name" label="Order Name" />
            <TextField source="client_name" label="Client" />
            <DateField source="order_date" label="Order Date" />
            <TextField source="order_status_name" label="Status" />
            <TextField source="payment_status_name" label="Payment Status" />
            <NumberField source="total_amount" label="Total Amount" />
            <NumberField source="parts_count" label="Parts" />
            <ShowButton />
        </Datagrid>
    </List>
);
