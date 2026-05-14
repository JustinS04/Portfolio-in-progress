import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Home />} />
        <Route path="/story" element={<Home />} />
        <Route path="/work" element={<Home />} />
        <Route path="/bets" element={<Home />} />
        <Route path="/hello" element={<Home />} />
      </Route>
    </Routes>
  );
}
