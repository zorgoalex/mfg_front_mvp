import { Admin, Resource, ListGuesser } from 'react-admin';
import { dataProvider } from './providers/dataProvider';

const App = () => {
    return (
        <Admin
            dataProvider={dataProvider}
            title="CRM Фрезеровка"
        >
            {/* Временно используем ListGuesser для тестирования */}
            <Resource
                name="clients"
                list={ListGuesser}
            />
        </Admin>
    );
};

export default App;
