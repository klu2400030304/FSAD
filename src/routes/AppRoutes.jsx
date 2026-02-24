import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';

// Auth pages
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';

// Customer pages
import Home from '../pages/customer/Home';
import Products from '../pages/customer/Products';
import About from '../pages/customer/About';
import Contact from '../pages/customer/Contact';
import ProductDetails from '../pages/customer/ProductDetails';
import Cart from '../pages/customer/Cart';
import Orders from '../pages/customer/Orders';
import Wishlist from '../pages/customer/Wishlist';
import Reviews from '../pages/customer/Reviews';

// Artisan pages
import ArtisanDashboard from '../pages/artisan/Dashboard';
import AddProduct from '../pages/artisan/AddProduct';
import MyProducts from '../pages/artisan/MyProducts';
import ArtisanOrders from '../pages/artisan/Orders';
import Messages from '../pages/artisan/Messages';

// Admin pages
import AdminDashboard from '../pages/admin/Dashboard';
import ManageUsers from '../pages/admin/ManageUsers';
import Transactions from '../pages/admin/Transactions';
import Reports from '../pages/admin/Reports';

// Consultant pages
import ConsultantDashboard from '../pages/consultant/Dashboard';
import VerifyContent from '../pages/consultant/VerifyContent';

// Layouts
import CustomerLayout from '../layouts/CustomerLayout';
import ArtisanLayout from '../layouts/ArtisanLayout';
import AdminLayout from '../layouts/AdminLayout';
import ConsultantLayout from '../layouts/ConsultantLayout';

// Other
import NotFound from '../pages/NotFound';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Customer routes */}
      <Route path="/" element={
        <CustomerLayout>
          <Home />
        </CustomerLayout>
      } />
      <Route path="/products" element={
        <CustomerLayout>
          <Products />
        </CustomerLayout>
      } />
      <Route path="/about" element={
        <CustomerLayout>
          <About />
        </CustomerLayout>
      } />
      <Route path="/contact" element={
        <CustomerLayout>
          <Contact />
        </CustomerLayout>
      } />
      <Route path="/product/:id" element={
        <CustomerLayout>
          <ProductDetails />
        </CustomerLayout>
      } />
      <Route path="/cart" element={
        <ProtectedRoute allowedRoles={['customer']}>
          <CustomerLayout>
            <Cart />
          </CustomerLayout>
        </ProtectedRoute>
      } />
      <Route path="/orders" element={
        <ProtectedRoute allowedRoles={['customer']}>
          <CustomerLayout>
            <Orders />
          </CustomerLayout>
        </ProtectedRoute>
      } />
      <Route path="/wishlist" element={
        <ProtectedRoute allowedRoles={['customer']}>
          <CustomerLayout>
            <Wishlist />
          </CustomerLayout>
        </ProtectedRoute>
      } />
      <Route path="/reviews" element={
        <ProtectedRoute allowedRoles={['customer']}>
          <CustomerLayout>
            <Reviews />
          </CustomerLayout>
        </ProtectedRoute>
      } />

      {/* Artisan routes */}
      <Route path="/artisan/dashboard" element={
        <ProtectedRoute allowedRoles={['artisan']}>
          <ArtisanLayout>
            <ArtisanDashboard />
          </ArtisanLayout>
        </ProtectedRoute>
      } />
      <Route path="/artisan/add-product" element={
        <ProtectedRoute allowedRoles={['artisan']}>
          <ArtisanLayout>
            <AddProduct />
          </ArtisanLayout>
        </ProtectedRoute>
      } />
      <Route path="/artisan/products" element={
        <ProtectedRoute allowedRoles={['artisan']}>
          <ArtisanLayout>
            <MyProducts />
          </ArtisanLayout>
        </ProtectedRoute>
      } />
      <Route path="/artisan/orders" element={
        <ProtectedRoute allowedRoles={['artisan']}>
          <ArtisanLayout>
            <ArtisanOrders />
          </ArtisanLayout>
        </ProtectedRoute>
      } />
      <Route path="/artisan/messages" element={
        <ProtectedRoute allowedRoles={['artisan']}>
          <ArtisanLayout>
            <Messages />
          </ArtisanLayout>
        </ProtectedRoute>
      } />

      {/* Admin routes */}
      <Route path="/admin/dashboard" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <AdminLayout>
            <AdminDashboard />
          </AdminLayout>
        </ProtectedRoute>
      } />
      <Route path="/admin/users" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <AdminLayout>
            <ManageUsers />
          </AdminLayout>
        </ProtectedRoute>
      } />
      <Route path="/admin/transactions" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <AdminLayout>
            <Transactions />
          </AdminLayout>
        </ProtectedRoute>
      } />
      <Route path="/admin/reports" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <AdminLayout>
            <Reports />
          </AdminLayout>
        </ProtectedRoute>
      } />

      {/* Consultant routes */}
      <Route path="/consultant/dashboard" element={
        <ProtectedRoute allowedRoles={['consultant']}>
          <ConsultantLayout>
            <ConsultantDashboard />
          </ConsultantLayout>
        </ProtectedRoute>
      } />
      <Route path="/consultant/verify" element={
        <ProtectedRoute allowedRoles={['consultant']}>
          <ConsultantLayout>
            <VerifyContent />
          </ConsultantLayout>
        </ProtectedRoute>
      } />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
