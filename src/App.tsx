import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from '@/components/Layout/MainLayout';
import Dashboard from '@/pages/Dashboard';
import Mixing from '@/pages/Mixing';
import Kneading from '@/pages/Kneading';
import Racking from '@/pages/Racking';
import Drying from '@/pages/Drying';
import Cutting from '@/pages/Cutting';
import Packaging from '@/pages/Packaging';
import Orders from '@/pages/Orders';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="mixing" element={<Mixing />} />
          <Route path="kneading" element={<Kneading />} />
          <Route path="racking" element={<Racking />} />
          <Route path="drying" element={<Drying />} />
          <Route path="cutting" element={<Cutting />} />
          <Route path="packaging" element={<Packaging />} />
          <Route path="orders" element={<Orders />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </Router>
  );
}
