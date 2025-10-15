import {
    Create,
    SimpleForm,
    TextInput,
    required,
    useCreate,
    useNotify,
    useRedirect,
} from 'react-admin';
import { useState } from 'react';
import { Button, Box, TextField as MuiTextField, IconButton } from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';

export const ClientCreate = () => {
    const notify = useNotify();
    const redirect = useRedirect();
    const [create] = useCreate();
    const [phones, setPhones] = useState<string[]>(['']);

    const addPhone = () => {
        setPhones([...phones, '']);
    };

    const removePhone = (index: number) => {
        const newPhones = phones.filter((_, i) => i !== index);
        setPhones(newPhones);
    };

    const updatePhone = (index: number, value: string) => {
        const newPhones = [...phones];
        newPhones[index] = value;
        setPhones(newPhones);
    };

    const handleSave = async (data: any) => {
        try {
            // Создаем клиента
            const clientResult = await create(
                'clients',
                { data },
                { returnPromise: true }
            );

            const clientId = clientResult.data.client_id;

            // Создаем телефоны если они есть
            const validPhones = phones.filter(phone => phone && phone.trim());
            if (validPhones.length > 0) {
                for (const phone of validPhones) {
                    await create(
                        'client_phones',
                        {
                            data: {
                                client_id: clientId,
                                phone_number: phone,
                            },
                        },
                        { returnPromise: true }
                    );
                }
            }

            notify('Client created successfully');
            redirect('show', 'clients', clientId);
        } catch (error) {
            notify('Error creating client', { type: 'error' });
        }
    };

    return (
        <Create>
            <SimpleForm onSubmit={handleSave}>
                <TextInput
                    source="client_name"
                    name="client_name"
                    label="Client Name"
                    validate={[required()]}
                    fullWidth
                />
                <TextInput
                    source="ref_key_1c"
                    name="ref_key_1c"
                    label="1C Reference Key"
                    fullWidth
                />

                <Box sx={{ mt: 2, mb: 2, width: '100%' }}>
                    <Box sx={{ mb: 1, fontWeight: 'bold', fontSize: '0.875rem', color: 'rgba(0, 0, 0, 0.6)' }}>
                        Phone Numbers
                    </Box>
                    {phones.map((phone, index) => (
                        <Box key={index} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                            <MuiTextField
                                fullWidth
                                label={`Phone ${index + 1}`}
                                value={phone}
                                onChange={(e) => updatePhone(index, e.target.value)}
                                placeholder="e.g., +1234567890"
                                variant="filled"
                                size="small"
                            />
                            <IconButton
                                onClick={() => removePhone(index)}
                                disabled={phones.length === 1}
                                color="error"
                                sx={{ ml: 1 }}
                            >
                                <DeleteIcon />
                            </IconButton>
                        </Box>
                    ))}
                    <Button
                        startIcon={<AddIcon />}
                        onClick={addPhone}
                        variant="outlined"
                        size="small"
                        sx={{ mt: 1 }}
                    >
                        Add Phone Number
                    </Button>
                </Box>
            </SimpleForm>
        </Create>
    );
};
