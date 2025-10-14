import {
    List,
    Datagrid,
    TextField,
    ReferenceField,
    EditButton,
    ShowButton,
    DeleteButton,
    SearchInput,
    TextInput,
    ReferenceInput,
    SelectInput,
} from 'react-admin';

const materialFilters = [
    <SearchInput key="material_name" name="material_name" source="material_name@ilike" alwaysOn placeholder="Search by name" />,
    <TextInput key="material_id" name="material_id" source="material_id@eq" label="ID" />,
    <ReferenceInput key="material_type_id" name="material_type_id" source="material_type_id@eq" reference="material_types" label="Material Type">
        <SelectInput optionText="material_type_name" />
    </ReferenceInput>,
    <ReferenceInput key="vendor_id" name="vendor_id" source="vendor_id@eq" reference="vendors" label="Vendor">
        <SelectInput optionText="vendor_name" />
    </ReferenceInput>,
];

export const MaterialList = () => (
    <List filters={materialFilters} sort={{ field: 'material_id', order: 'DESC' }}>
        <Datagrid>
            <TextField source="material_id" label="ID" />
            <TextField source="material_name" label="Material Name" />
            <TextField source="unit" label="Unit" />
            <ReferenceField source="material_type_id" reference="material_types" label="Type" link={false}>
                <TextField source="material_type_name" />
            </ReferenceField>
            <ReferenceField source="vendor_id" reference="vendors" label="Vendor" link={false}>
                <TextField source="vendor_name" />
            </ReferenceField>
            <ShowButton />
            <EditButton />
            <DeleteButton />
        </Datagrid>
    </List>
);
