import { Admin, Resource } from 'react-admin';
import { dataProvider } from './providers/dataProvider';
import { ClientList, ClientEdit, ClientCreate, ClientShow } from './resources/clients';
import { MaterialList, MaterialEdit, MaterialCreate, MaterialShow } from './resources/materials';
import { MaterialTypeList, MaterialTypeEdit, MaterialTypeCreate, MaterialTypeShow } from './resources/materialTypes';
import { VendorList, VendorEdit, VendorCreate, VendorShow } from './resources/vendors';
import { SupplierList, SupplierEdit, SupplierCreate, SupplierShow } from './resources/suppliers';
import { MillingTypeList, MillingTypeEdit, MillingTypeCreate, MillingTypeShow } from './resources/millingTypes';
import { FilmTypeList, FilmTypeEdit, FilmTypeCreate, FilmTypeShow } from './resources/filmTypes';
import { FilmVendorList, FilmVendorEdit, FilmVendorCreate, FilmVendorShow } from './resources/filmVendors';
import { FilmList, FilmEdit, FilmCreate, FilmShow } from './resources/films';
import { EdgeTypeList, EdgeTypeEdit, EdgeTypeCreate, EdgeTypeShow } from './resources/edgeTypes';
import { OrderStatusList, OrderStatusEdit, OrderStatusCreate, OrderStatusShow } from './resources/orderStatuses';
import { PaymentStatusList, PaymentStatusEdit, PaymentStatusCreate, PaymentStatusShow } from './resources/paymentStatuses';
import { OrderList, OrderShow } from './resources/orders';

const App = () => {
    return (
        <Admin
            dataProvider={dataProvider}
            title="CRM Фрезеровка"
        >
            <Resource
                name="clients"
                list={ClientList}
                edit={ClientEdit}
                create={ClientCreate}
                show={ClientShow}
            />
            {/* Client phones - helper resource for ReferenceManyField */}
            <Resource name="client_phones" />
            <Resource
                name="materials"
                list={MaterialList}
                edit={MaterialEdit}
                create={MaterialCreate}
                show={MaterialShow}
            />
            {/* Справочники материалов */}
            <Resource
                name="material_types"
                list={MaterialTypeList}
                edit={MaterialTypeEdit}
                create={MaterialTypeCreate}
                show={MaterialTypeShow}
                options={{ label: 'Material Types' }}
            />
            <Resource
                name="vendors"
                list={VendorList}
                edit={VendorEdit}
                create={VendorCreate}
                show={VendorShow}
            />
            <Resource
                name="suppliers"
                list={SupplierList}
                edit={SupplierEdit}
                create={SupplierCreate}
                show={SupplierShow}
            />
            <Resource
                name="milling_types"
                list={MillingTypeList}
                edit={MillingTypeEdit}
                create={MillingTypeCreate}
                show={MillingTypeShow}
                options={{ label: 'Milling Types' }}
            />
            {/* Справочники плёнок */}
            <Resource
                name="film_types"
                list={FilmTypeList}
                edit={FilmTypeEdit}
                create={FilmTypeCreate}
                show={FilmTypeShow}
                options={{ label: 'Film Types' }}
            />
            <Resource
                name="film_vendors"
                list={FilmVendorList}
                edit={FilmVendorEdit}
                create={FilmVendorCreate}
                show={FilmVendorShow}
                options={{ label: 'Film Vendors' }}
            />
            <Resource
                name="films"
                list={FilmList}
                edit={FilmEdit}
                create={FilmCreate}
                show={FilmShow}
            />
            {/* Справочники заказов */}
            <Resource
                name="edge_types"
                list={EdgeTypeList}
                edit={EdgeTypeEdit}
                create={EdgeTypeCreate}
                show={EdgeTypeShow}
                options={{ label: 'Edge Types' }}
            />
            <Resource
                name="order_statuses"
                list={OrderStatusList}
                edit={OrderStatusEdit}
                create={OrderStatusCreate}
                show={OrderStatusShow}
                options={{ label: 'Order Statuses' }}
            />
            <Resource
                name="payment_statuses"
                list={PaymentStatusList}
                edit={PaymentStatusEdit}
                create={PaymentStatusCreate}
                show={PaymentStatusShow}
                options={{ label: 'Payment Statuses' }}
            />
            {/* Заказы (READ-ONLY MVP) */}
            <Resource
                name="orders_view"
                list={OrderList}
                show={OrderShow}
                options={{ label: 'Orders' }}
            />
        </Admin>
    );
};

export default App;
