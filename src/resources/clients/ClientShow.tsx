import {
    Show,
    SimpleShowLayout,
    TextField,
    ReferenceManyField,
    Datagrid,
} from 'react-admin';

export const ClientShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="client_id" label="ID" />
            <TextField source="client_name" label="Client Name" />
            <TextField source="ref_key_1c" label="1C Reference Key" />
            <ReferenceManyField
                reference="client_phones"
                target="client_id"
                label="Phone Numbers"
            >
                <Datagrid bulkActionButtons={false}>
                    <TextField source="phone_number" label="Phone Number" />
                </Datagrid>
            </ReferenceManyField>
        </SimpleShowLayout>
    </Show>
);
