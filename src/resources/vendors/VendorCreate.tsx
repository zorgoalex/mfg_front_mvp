import {
    Create,
    SimpleForm,
    TextInput,
    required,
} from 'react-admin';

export const VendorCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput
                source="vendor_name"
                name="vendor_name"
                label="Vendor Name"
                validate={[required()]}
                fullWidth
            />
        </SimpleForm>
    </Create>
);
