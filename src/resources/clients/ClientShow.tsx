import {
    Show,
    SimpleShowLayout,
    TextField,
} from 'react-admin';

export const ClientShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="client_id" label="ID" />
            <TextField source="client_name" label="Client Name" />
            <TextField source="ref_key_1c" label="1C Reference Key" />
        </SimpleShowLayout>
    </Show>
);
