import {
    Show,
    SimpleShowLayout,
    TextField,
} from 'react-admin';

export const EdgeTypeShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="edge_type_id" label="ID" />
            <TextField source="edge_type_name" label="Edge Type Name" />
            <TextField source="ref_key_1c" label="1C Reference Key" />
        </SimpleShowLayout>
    </Show>
);
