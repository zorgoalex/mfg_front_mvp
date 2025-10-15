import {
    Edit,
    TabbedForm,
    FormTab,
    TextInput,
    required,
    useRecordContext,
    useUpdate,
    useCreate,
    useDelete,
    useNotify,
    useRedirect,
} from 'react-admin';
import { useEffect, useState } from 'react';
import { Button, Box, TextField as MuiTextField, IconButton, CircularProgress } from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';

export const ClientEdit = () => {
    const notify = useNotify();
    const redirect = useRedirect();
    const [update] = useUpdate();
    const [create] = useCreate();
    const [deleteOne] = useDelete();

    const handleSave = async (data: any, phones: string[]) => {
        try {
            const clientId = data.client_id;

            // Обновляем клиента
            await update(
                'clients',
                { id: clientId, data },
                { returnPromise: true }
            );

            // Получаем существующие телефоны
            const existingPhonesResponse = await fetch(
                `${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/client_phones?client_id=eq.${clientId}`,
                {
                    headers: {
                        'Authorization': `Bearer ${import.meta.env.VITE_API_TOKEN}`,
                        'Accept': 'application/json',
                    },
                }
            );
            const existingPhones = await existingPhonesResponse.json();

            // Удаляем все существующие телефоны
            for (const phone of existingPhones) {
                await deleteOne(
                    'client_phones',
                    { id: phone.phone_id },
                    { returnPromise: true }
                );
            }

            // Создаем новые телефоны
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

            notify('Client updated successfully');
            redirect('show', 'clients', clientId);
        } catch (error) {
            notify('Error updating client', { type: 'error' });
        }
    };

    return (
        <Edit>
            <ClientEditForm onSave={handleSave} />
        </Edit>
    );
};

// Компонент формы с управлением телефонами
const ClientEditForm = ({ onSave }: { onSave: (data: any, phones: string[]) => Promise<void> }) => {
    const record = useRecordContext();
    const [phones, setPhones] = useState<string[]>(['']);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (record && record.client_id) {
            // Загружаем телефоны клиента
            fetch(
                `${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/client_phones?client_id=eq.${record.client_id}`,
                {
                    headers: {
                        'Authorization': `Bearer ${import.meta.env.VITE_API_TOKEN}`,
                        'Accept': 'application/json',
                    },
                }
            )
                .then((res) => res.json())
                .then((data) => {
                    if (data && data.length > 0) {
                        setPhones(data.map((p: any) => p.phone_number));
                    }
                    setLoading(false);
                })
                .catch(() => {
                    setLoading(false);
                });
        }
    }, [record]);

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

    const handleSubmit = (data: any) => {
        return onSave(data, phones);
    };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <TabbedForm onSubmit={handleSubmit}>
            <FormTab label="General">
                <TextInput source="client_id" name="client_id" label="ID" disabled />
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
            </FormTab>
            <FormTab label="Phone Numbers">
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
            </FormTab>
        </TabbedForm>
    );
};
