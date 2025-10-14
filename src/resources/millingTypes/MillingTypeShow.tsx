import {
    Show,
    SimpleShowLayout,
    TextField,
    NumberField,
} from 'react-admin';

export const MillingTypeShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="milling_type_id" label="ID" />
            <TextField source="milling_type_name" label="Milling Type Name" />
            <NumberField source="cost_per_sqm" label="Cost per m²" />
            <TextField source="ref_key_1c" label="1C Reference Key" />
        </SimpleShowLayout>
    </Show>
);
