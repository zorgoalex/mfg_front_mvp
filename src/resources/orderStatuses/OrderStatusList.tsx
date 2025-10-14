import {
    List,
    Datagrid,
    TextField,
    EditButton,
    ShowButton,
    DeleteButton,
    SearchInput,
} from 'react-admin';

const orderStatusFilters = [
    <SearchInput key="order_status_name" name="order_status_name" source="order_status_name@ilike" alwaysOn placeholder="Search by name" />,
];

export const OrderStatusList = () => (
    <List filters={orderStatusFilters} sort={{ field: 'order_status_id', order: 'ASC' }}>
        <Datagrid>
            <TextField source="order_status_id" label="ID" />
            <TextField source="order_status_name" label="Order Status Name" />
            <ShowButton />
            <EditButton />
            <DeleteButton />
        </Datagrid>
    </List>
);
