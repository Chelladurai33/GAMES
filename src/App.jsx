import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import AllGames from './pages/AllGames';
import History from './pages/History';
import Analytics from './pages/Analytics';
import HowToPlay from './pages/HowToPlay';
import Settings from './pages/Settings';
import GridChallenge from './games/GridChallenge';
import InductiveReasoning from './games/InductiveReasoning';
import GeoSudo from './games/GeoSudo';
import MotionChallenge from './games/MotionChallenge';
import SwitchChallenge from './games/SwitchChallenge';
import DigitChallenge from './games/DigitChallenge';
import MixedChallenge from './games/MixedChallenge';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<AllGames />} />
            <Route path="games" element={<AllGames />} />
            <Route path="games/grid" element={<GridChallenge />} />
            <Route path="games/inductive" element={<InductiveReasoning />} />
            <Route path="games/geosudo" element={<GeoSudo />} />
            <Route path="games/motion" element={<MotionChallenge />} />
            <Route path="games/switch" element={<SwitchChallenge />} />
            <Route path="games/digit" element={<DigitChallenge />} />
            <Route path="games/mixed" element={<MixedChallenge mode="mixed" />} />
            <Route path="games/daily" element={<MixedChallenge mode="daily" />} />
            <Route path="history" element={<History />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="how-to-play" element={<HowToPlay />} />
            <Route path="settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
