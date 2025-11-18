import { createBrowserRouter } from "react-router-dom";
import Main from "../Layouts/Main";
import Home from "../Pages/Home/Home";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import ProductDetails from "../Pages/ProductDetails/ProductDetails";
import Login from "../Pages/Login/Login";
import SingUp from "../Pages/Home/SingUp/SingUp";
import AllProducts from "../Pages/AllProducts/AllProducts";
import ContactUs from "../Pages/ContactUs/ContactUs";
import DashBoard from "../Layouts/DashBoard";
import AdminHome from "../DashBoard/Admin/AdminHome";
import AddProduct from "../DashBoard/AddProducts/Addproducts";
import MyProfile from "../DashBoard/MyProfile/MyProfile";
import MyProducts from "../DashBoard/MyProducts/MyProducts";
import UpdateProducts from "../DashBoard/UpdateProducts/UpdateProducts";
import FAQ from "../Pages/FAQ/FAQ";
import ProductReview from "../DashBoard/ProductReview/ProductReview";
import ReportedContents from "../DashBoard/ReportContent/ReportContents";
import UserHome from "../DashBoard/UserHome/UserHome";
import UserManage from "../DashBoard/UserManage/UserManage";
import AboutUs from "../Share/AboutUs/AboutUs";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Main></Main>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path: "/",
        element: <Home></Home>,
      },
      {
        path: "/products/:id",
        element: <ProductDetails></ProductDetails>,
      },
      {
        path: "/products",
        element: <AllProducts></AllProducts>,
      },
      {
        path: "/contactUs",
        element: <ContactUs></ContactUs>,
      },
      {
        path: "/faq",
        element: <FAQ></FAQ>
      },
      {
        path: "/aboutUs",
        element: <AboutUs></AboutUs>
      },
      {
        path: "/login",
        element: <Login></Login>,
      },
      {
        path: "/singUp",
        element: <SingUp></SingUp>,
      },
    ],
  },
  {
    path: "/dashBoard",
    element: <DashBoard></DashBoard>,
    children: [
      {
        path: "userHome",
        element: <UserHome></UserHome>
      },
      {
        path: "adminHome",
        element: <AdminHome></AdminHome>,
      },
      {
        path: "addProducts",
        element: <AddProduct></AddProduct>,
      },
      {
        path: "myProfile",
        element: <MyProfile></MyProfile>,
      },
      {
        path: "productReview",
        element: <ProductReview></ProductReview>,
      },
      {
        path: "reportedContents",
        element: <ReportedContents></ReportedContents>
      },
      {
        path: "myProducts",
        element: <MyProducts></MyProducts>,
      },
      {
        path: "usersManage",
        element: <UserManage></UserManage>,
      },
      {
        path: "update-product/:id",
        element: <UpdateProducts></UpdateProducts>
      },
    ],
  },
]);
