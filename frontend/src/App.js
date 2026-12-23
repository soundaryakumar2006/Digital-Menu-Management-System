import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './Component/Home';
import Login from './Component/Login';
import AdminDashboard from './Component/AdminDashboard';
import UserDashboard from './Component/UserDashboard';
import FormerDashboard from './Component/FormerDashboard';
import ChefDashboard from './Component/ChefDashboard';
import RetailerDashbaord from './Component/RetailerDashbaord';
import Foodtype from './Component/Foodtype';
import AddFood from './Component/AddFood';
import Addchef from './Component/Addchef';
import Category from './Component/Category';
import Registration from './Component/Registration';
import ViewFoods from './Component/ViewFoods';
import AddProducts from './Component/AddProducts';
import ApproveproductsFormer from './Component/ApproveproductsFormer';
import Approveproducts from './Component/Approveproducts';
import Addcart from './Component/Addcart';
import Vieworders from './Component/Vieworders';
import Viewitems from './Component/Viewitems';
import ViewFoodItems from './Component/ViewFoodItems';
import ViewProductFormer from './Component/ViewProductFormer';
import ViewProductsRetails from './Component/ViewProductsRetails';
import FoodStatus from './Component/FoodStatus';
import UpdatePassword from './Component/UpdatePassword';
import UpdateChefPassword from './Component/UpdateChefPassword';
import UpdateChefProfile from './Component/UpdateChefProfile';
import UpdateFormerPassword from './Component/UpdateFormerPassword';
import UpdateFormerProfile from './Component/UpdateFormerProfile';
import UpdateRetailerPassword from './Component/UpdateRetailerPassword';
import UpdateRetailerProfile from './Component/UpdateRetailerProfile';
import UpdateUserPassword from './Component/UpdateUserPassword';
import UpdateUserProfile from './Component/UpdateUserProfile';
import ViewStocks from './Component/ViewStocks';
import RequestProducts from './Component/RequestProducts';
import Viewrequestproduct from './Component/Viewrequestproduct';
import ApproveRequestproduct from './Component/ApproveRequestproduct';
import ViewProduct from './Component/ViewProduct';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/Registration' element={<Registration />} />

          <Route path='AdminDashboard' element={<AdminDashboard />}>
            <Route path='Foodtype' element={<Foodtype />} />
            <Route path='AddFood' element={<AddFood />} />
            <Route path='Addchef' element={<Addchef />} />
            <Route path='Category' element={<Category />} />
            <Route path='AddProducts' element={<AddProducts />} />
            <Route path='ViewStocks' element={<ViewStocks />} />
            <Route path='FoodStatus' element={<FoodStatus />} />
            <Route path='UpdatePassword' element={<UpdatePassword />} />
            <Route path='Viewrequestproduct' element={<Viewrequestproduct />} />
            <Route path='ApproveRequestproduct' element={<ApproveRequestproduct />} />
          </Route>

          <Route path='UserDashboard' element={<UserDashboard />} >
            <Route path='ViewFoods' element={<ViewFoods />} />
            <Route path='Addcart' element={<Addcart />} />
            <Route path='Vieworders' element={<Vieworders />} />
            <Route path='UpdateUserPassword' element={<UpdateUserPassword />} />
            <Route path='UpdateUserProfile' element={<UpdateUserProfile />} />
          </Route>

          <Route path='FormerDashboard' element={<FormerDashboard />}>
            <Route path='ApproveproductsFormer' element={<ApproveproductsFormer />} />
            <Route path='ViewProductFormer' element={<ViewProductFormer />} />
            <Route path='UpdateFormerPassword' element={<UpdateFormerPassword />} />
            <Route path='UpdateFormerProfile' element={<UpdateFormerProfile />} />
          </Route>


          <Route path='ChefDashboard' element={<ChefDashboard />} >
            <Route path='Viewitems' element={<Viewitems />} />
            <Route path='ViewFoodItems' element={<ViewFoodItems />} />
            <Route path='ViewStocks' element={<ViewStocks />} />
            <Route path='RequestProducts' element={<RequestProducts />} />
            <Route path='ViewProduct' element={<ViewProduct />} />
            <Route path='UpdateChefPassword' element={<UpdateChefPassword />} />
            <Route path='UpdateChefProfile' element={<UpdateChefProfile />} />

          </Route>


          <Route path='RetailerDashbaord' element={<RetailerDashbaord />}>
            <Route path='Approveproducts' element={<Approveproducts />} />
            <Route path='ViewProductsRetails' element={<ViewProductsRetails />} />
            <Route path='UpdateRetailerPassword' element={<UpdateRetailerPassword />} />
            <Route path='UpdateRetailerProfile' element={<UpdateRetailerProfile />} />

          </Route>



        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
