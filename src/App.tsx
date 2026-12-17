import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { Toaster } from 'react-hot-toast';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './views/Home';
import About from './views/About';
import Login from './views/Login';
import Signup from './views/Signup';
import Privacy from './views/Privacy';
import Blog from './views/Blog';
import Cookies from './views/Cookies';
import Terms from './views/Terms';

import FAQs from './views/Faqs';


import Join from './views/Services/JoinChurches';
import Donate from './views/Services/Donate';
import Pledges from './views/Services/Pledges';
import ManageEvents from './views/Services/ManageEvents';
import Pricing from './views/Pricing';
import Findings from './views/Findings';
import ProductDetail from './views/ProductDetail';
import Jewellery from './views/Jewellery';
import BeadStrings from './views/BeadStrings';
import PearlStrings from './views/PearlStrings';
import Beads from './views/Beads';
import Rocks from './views/Rocks';
import Birthstones from './views/BirthStones';
import Checkout from './views/Checkout';
import AdminApp from './admin/App';




function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Toaster position="top-right" />
        <Router>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Home />} />
                <Route path="/about" element={<About />} />

                <Route path="/blogs" element={<Blog />} />



                // In your App.js, add this route:

                // Inside your Routes component:
                <Route path="/findings" element={<Findings />} />
                <Route path="/jewellery" element={<Jewellery />} />
                <Route path="/bead-strings" element={<BeadStrings />} />
                <Route path="/pearl-strings" element={<PearlStrings />} />
                <Route path="/beads" element={<Beads />} />
                <Route path="/rocks" element={<Rocks />} />
                <Route path="/other" element={<Rocks />} />
                <Route path="/birthstones" element={<Birthstones />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/checkout/:id" element={<Checkout />} />
                <Route path="/admin" element={<AdminApp />} />




                <Route path="/faqs" element={<FAQs />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/cookies" element={<Cookies />} />
                <Route path="/pricing" element={<Pricing />} />




                <Route path="/join-churches" element={<ProtectedRoute> <Join /> </ProtectedRoute>} />
                <Route path="/donate" element={<ProtectedRoute> <Donate /> </ProtectedRoute>} />
                <Route path="/pledges" element={<ProtectedRoute> <Pledges /> </ProtectedRoute>} />
                <Route path="/manage-events" element={<ProtectedRoute> <ManageEvents /> </ProtectedRoute>} />













              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;