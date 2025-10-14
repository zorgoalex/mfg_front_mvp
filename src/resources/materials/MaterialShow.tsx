import {
    Show,
    SimpleShowLayout,
    TextField,
    ReferenceField,
} from 'react-admin';

export const MaterialShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="material_id" label="ID" />
            <TextField source="material_name" label="Material Name" />
            <TextField source="unit" label="Unit" />
            <ReferenceField source="material_type_id" reference="material_types" label="Material Type">
                <TextField source="material_type_name" />
            </ReferenceField>
            <ReferenceField source="vendor_id" reference="vendors" label="Vendor">
                <TextField source="vendor_name" />
            </ReferenceField>
            <ReferenceField source="default_supplier_id" reference="suppliers" label="Default Supplier">
                <TextField source="supplier_name" />
            </ReferenceField>
            <TextField source="description" label="Description" />
            <TextField source="ref_key_1c" label="1C Reference Key" />
        </SimpleShowLayout>
    </Show>
);
