import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Subscribe from './pages/Subscribe';
import Unsubscribe from './pages/Unsubscribe';
import MySubscriptions from './pages/MySubscriptions';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/subscribe" element={<Subscribe />} />
          <Route path="/unsubscribe" element={<Unsubscribe />} />
          <Route path="/my-subscriptions" element={<MySubscriptions />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
