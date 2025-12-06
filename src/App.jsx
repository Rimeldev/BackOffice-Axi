import { Route, Routes, Navigate } from 'react-router-dom'
  import { Toaster } from 'react-hot-toast';
import Login from "./components/Login";
import CheckAccount from "./components/CheckAccount";
import SetPassword from "./components/SetPassword";
import ForgetPassword from "./components/ForgetPassword";
import Dashboard from "./components/Dashboard";
import User from "./components/Users";
import Sidebar from "./components/Sidebar";
import AddAdmin from "./components/AddAdmin";
import CategoriesStands from "./components/CategoriesStands";
import Stands from "./components/Stands";
import StandsValid from "./components/StandsValid";
import StandsDetails from "./components/StandsDetail";
import AddCategorie from "./components/AddCategorie";
import ActivityUser from "./components/ActivityUser";
import Publication from "./components/Publications";

function App() {
  return (

    <>
   
    <Toaster position="top-right" reverseOrder={false} />
    <Routes>
       {/* Redirection automatique */}
        <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />
      <Route path="/check-account" element={<CheckAccount />} />
      <Route path="/set-password" element={<SetPassword />} />
      <Route path="/forget-password" element={<ForgetPassword />} />



      <Route
        path="/dashboard"
        element={
          <Sidebar activeItem="dashboard">
            <Dashboard />
          </Sidebar>
        }
      />

      <Route
        path="/users"
        element={
          <Sidebar activeItem="users">
            <User />
          </Sidebar>
        }
      />

       <Route
        path="/activity-user/:user_id"
        element={
          <Sidebar activeItem="activity-user">
            <ActivityUser />
          </Sidebar>
        }
      />

      <Route
        path="/add-admin"
        element={
          <Sidebar activeItem="add-admin">
            <AddAdmin />
          </Sidebar>
        }
      />

      <Route
        path="/categories-stands"
        element={
          <Sidebar activeItem="categories-stands">
            <CategoriesStands />
          </Sidebar>
        }
      />

       <Route
        path="/stands"
        element={
          <Sidebar activeItem="stands">
            <Stands />
          </Sidebar>
        }
      />

       <Route
        path="/stands-valid"
        element={
          <Sidebar activeItem="stands-valid">
            <StandsValid />
          </Sidebar>
        }
        />

        <Route
        path="/stands/:id"
        element={
          <Sidebar activeItem="stands-details">
            <StandsDetails />
          </Sidebar>
        }
        />
      

      <Route
        path="/add-categorie"
        element={
          <Sidebar activeItem="add-categorie">
            <AddCategorie />
          </Sidebar>
        }
      />

      <Route
        path="/publications"
        element={
          <Sidebar activeItem="publications">
            <Publication />
          </Sidebar>
        }
      />

    </Routes>
     </>
  );
}

export default App;
