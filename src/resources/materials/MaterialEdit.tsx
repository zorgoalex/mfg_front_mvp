import {
    Edit,
    SimpleForm,
    TextInput,
    ReferenceInput,
    SelectInput,
    required,
} from 'react-admin';

export const MaterialEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="material_id" name="material_id" label="ID" disabled />
            <TextInput
                source="material_name"
                name="material_name"
                label="Material Name"
                validate={[required()]}
                fullWidth
            />
            <TextInput
                source="unit"
                name="unit"
                label="Unit of Measurement"
                helperText="e.g., kg, m², pcs"
            />
            <ReferenceInput
                source="material_type_id"
                reference="material_types"
                label="Material Type"
            >
                <SelectInput name="material_type_id" optionText="material_type_name" validate={[required()]} />
            </ReferenceInput>
            <ReferenceInput
                source="vendor_id"
                reference="vendors"
                label="Vendor"
            >
                <SelectInput name="vendor_id" optionText="vendor_name" validate={[required()]} />
            </ReferenceInput>
            <ReferenceInput
                source="default_supplier_id"
                reference="suppliers"
                label="Default Supplier"
            >
                <SelectInput name="default_supplier_id" optionText="supplier_name" />
            </ReferenceInput>
            <TextInput
                source="description"
                name="description"
                label="Description"
                multiline
                rows={3}
                fullWidth
            />
            <TextInput
                source="ref_key_1c"
                name="ref_key_1c"
                label="1C Reference Key"
                fullWidth
            />
        </SimpleForm>
    </Edit>
);
