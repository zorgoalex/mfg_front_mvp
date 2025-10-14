import {
    Show,
    TabbedShowLayout,
    Tab,
    TextField,
    DateField,
    NumberField,
    UrlField,
} from 'react-admin';

export const OrderShow = () => (
    <Show resource="orders_view">
        <TabbedShowLayout>
            <Tab label="General">
                <TextField source="order_id" label="ID" />
                <TextField source="order_name" label="Order Name" />
                <TextField source="client_name" label="Client" />
                <DateField source="order_date" label="Order Date" />
                <TextField source="status" label="Status" />
                <NumberField source="priority" label="Priority" />
                <DateField source="planned_completion_date" label="Planned Completion" />
                <DateField source="completion_date" label="Actual Completion" />
            </Tab>
            <Tab label="Financial">
                <TextField source="payment_status_name" label="Payment Status" />
                <NumberField source="total_amount" label="Total Amount" options={{ style: 'currency', currency: 'RUB' }} />
                <NumberField source="discount" label="Discount" options={{ style: 'currency', currency: 'RUB' }} />
                <NumberField source="discounted_amount" label="Discounted Amount" options={{ style: 'currency', currency: 'RUB' }} />
                <NumberField source="paid_amount" label="Paid Amount" options={{ style: 'currency', currency: 'RUB' }} />
                <DateField source="payment_date" label="Payment Date" />
                <DateField source="issue_date" label="Issue Date" />
            </Tab>
            <Tab label="Production">
                <NumberField source="parts_count" label="Parts Count" />
                <NumberField source="total_area" label="Total Area (m²)" />
                <TextField source="milling_type_name" label="Milling Type" />
                <TextField source="edge_type_name" label="Edge Type" />
                <TextField source="film_name" label="Film" />
                <TextField source="material_name" label="Material" />
            </Tab>
            <Tab label="Files & Team">
                <UrlField source="link_cutting_file" label="Cutting File" />
                <UrlField source="link_cutting_image_file" label="Cutting Image" />
                <TextField source="manager_name" label="Manager" />
                <TextField source="created_by_name" label="Created By" />
                <TextField source="edited_by_name" label="Edited By" />
                <TextField source="order_ref_key_1c" label="Order 1C Key" />
                <TextField source="client_ref_key_1c" label="Client 1C Key" />
            </Tab>
        </TabbedShowLayout>
    </Show>
);
