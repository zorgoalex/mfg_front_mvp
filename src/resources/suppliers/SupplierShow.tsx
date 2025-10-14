import {
    Show,
    SimpleShowLayout,
    TextField,
} from 'react-admin';

export const SupplierShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="supplier_id" label="ID" />
            <TextField source="name" label="Supplier Name" />
            <TextField source="address" label="Address" />
            <TextField source="contact_person" label="Contact Person" />
            <TextField source="phone" label="Phone" />
            <TextField source="ref_key_1c" label="1C Reference Key" />
        </SimpleShowLayout>
    </Show>
);
