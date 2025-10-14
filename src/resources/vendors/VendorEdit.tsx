import {
    Edit,
    SimpleForm,
    TextInput,
    required,
} from 'react-admin';

export const VendorEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="vendor_id" name="vendor_id" label="ID" disabled />
            <TextInput
                source="vendor_name"
                name="vendor_name"
                label="Vendor Name"
                validate={[required()]}
                fullWidth
            />
        </SimpleForm>
    </Edit>
);
