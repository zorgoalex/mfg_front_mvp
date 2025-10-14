import {
    Show,
    SimpleShowLayout,
    TextField,
} from 'react-admin';

export const MaterialTypeShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="material_type_id" label="ID" />
            <TextField source="material_type_name" label="Material Type Name" />
        </SimpleShowLayout>
    </Show>
);
