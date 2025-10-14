import {
    Create,
    SimpleForm,
    TextInput,
    required,
} from 'react-admin';

export const SupplierCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput
                source="name"
                name="name"
                label="Supplier Name"
                validate={[required()]}
                fullWidth
            />
            <TextInput
                source="address"
                name="address"
                label="Address"
                fullWidth
            />
            <TextInput
                source="contact_person"
                name="contact_person"
                label="Contact Person"
                fullWidth
            />
            <TextInput
                source="phone"
                name="phone"
                label="Phone"
            />
            <TextInput
                source="ref_key_1c"
                name="ref_key_1c"
                label="1C Reference Key"
                fullWidth
            />
        </SimpleForm>
    </Create>
);
