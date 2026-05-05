import { Routes, Route } from 'react-router-dom';
import UserPage from '@/pages/user';
import RolePage from '@/pages/role';
import MenuPage from '@/pages/menu';
import DictPage from '@/pages/dict';

export function Router() {
  return (
    <Routes>
      <Route path="/user" element={<UserPage />} />
      <Route path="/role" element={<RolePage />} />
      <Route path="/menu" element={<MenuPage />} />
      <Route path="/dict" element={<DictPage />} />
    </Routes>
  );
}