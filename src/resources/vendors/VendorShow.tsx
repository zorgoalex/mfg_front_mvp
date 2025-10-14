import {
    Show,
    SimpleShowLayout,
    TextField,
} from 'react-admin';

export const VendorShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="vendor_id" label="ID" />
            <TextField source="vendor_name" label="Vendor Name" />
        </SimpleShowLayout>
    </Show>
);
