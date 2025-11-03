import { Routes, Route } from 'react-router';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import DetailPage from './pages/DetailPage';
import StatsPage from './pages/StatsPage';
import NotFound from './pages/NotFound';

const App = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="personaje/:id" element={<DetailPage />} />
        <Route path="stats" element={<StatsPage />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;