import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Main from './components/Pages/Main/Main';
import Catalog from './components/Pages/Catalog/Catalog';
import Collection from './components/Pages/Collection/Collection';
import AboutUs from './components/Pages/AboutUs/AboutUs';
import Documentation from './components/Pages/Documentation/Documentation';
import Basket from './components/Pages/Basket/Basket';
import Contacts from './components/Contacts/Contacts';
import ProductPage from './components/Pages/Product/ProductPage';
import { CartProvider } from './shop/CartContext';
import ScrollToTop from './shared/scrollTop/scrollTop';

function PageRoutes() {
  const location = useLocation();
  return <AnimatePresence mode="wait" initial={false}>
    <motion.div key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
      <Routes location={location}>
        <Route path="/" element={<Main />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/aboutUs" element={<AboutUs />} />
        <Route path="/documentation" element={<Documentation />} />
        <Route path="/basket" element={<Basket />} />
        <Route path="/contacts" element={<main><Contacts /></main>} />
        <Route path="*" element={<main className="not-found"><h1>Страница не найдена</h1><a href="/Advolatum/">На главную</a></main>} />
      </Routes>
    </motion.div>
  </AnimatePresence>;
}

function App() {
  return <BrowserRouter basename="/Advolatum">
    <CartProvider>
      <Header />
      <ScrollToTop />
      <PageRoutes />
      <Footer />
    </CartProvider>
  </BrowserRouter>;
}

export default App;
