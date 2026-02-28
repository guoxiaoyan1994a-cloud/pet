/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Favorites from './pages/Favorites';
import Messages from './pages/Messages';
import Profile from './pages/Profile';
import PetDetail from './pages/PetDetail';
import BottomNav from './components/BottomNav';

function MainLayout() {
  return (
    <div className="max-w-md mx-auto bg-white dark:bg-slate-900 min-h-screen shadow-2xl overflow-hidden relative">
      <Outlet />
      <BottomNav />
    </div>
  );
}

function FullScreenLayout() {
  return (
    <div className="max-w-md mx-auto bg-white dark:bg-slate-900 min-h-screen shadow-2xl overflow-hidden relative">
      <Outlet />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Routes with Bottom Navigation */}
        <Route element={<MainLayout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* Routes without Bottom Navigation */}
        <Route element={<FullScreenLayout />}>
          <Route path="/pet/:id" element={<PetDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
