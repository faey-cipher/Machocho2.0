import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from '../lib/PageNotFound.jsx';
import Home from '../pages/Home.jsx';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </Router>
  );
}

export default App

