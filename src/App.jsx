import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Personnel from './pages/Personnel';
import Training from './pages/Training';
import Shifts from './pages/Shifts';
import Salary from './pages/Salary';
import Assessment from './pages/Assessment';
import Rewards from './pages/Rewards';
import RoleSwitcher from './components/RoleSwitcher';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="personnel" element={<Personnel />} />
            <Route path="training" element={<Training />} />
            <Route path="shifts" element={<Shifts />} />
            <Route path="salary" element={<Salary />} />
            <Route path="assessment" element={<Assessment />} />
            <Route path="rewards" element={<Rewards />} />
          </Route>
        </Routes>
        <RoleSwitcher />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
