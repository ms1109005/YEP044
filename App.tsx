
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { Contact } from './pages/Contact';
import { ProductDetails } from './pages/ProductDetails';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Account } from './pages/Account';
import { Story } from './pages/Story';
import { CartItem, Product, Page, User } from './types';
import { authService } from './auth';

const App: React.FC = () => {
  // State
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  // Load cart from local storage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('sunbag_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse cart', e);
      }
    }
    // Check session
    const sessionUser = authService.getSession();
    if (sessionUser) {
        setUser(sessionUser);
    }
  }, []);

  // Save cart to local storage
  useEffect(() => {
    localStorage.setItem('sunbag_cart', JSON.stringify(cart));
  }, [cart]);

  // Handlers
  const handleAddToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const handleNavigate = (page: Page) => {
    window.scrollTo(0, 0);
    setCurrentPage(page);
    // Clear selected product if leaving details to avoid state confusion
    if (page !== 'details') {
        setSelectedProduct(null);
    }
  };

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    handleNavigate('details');
  };

  const handleBackToShop = () => {
    handleNavigate('shop');
  };

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    handleNavigate('account');
  };

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    handleNavigate('home');
  };

  // Render Page
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'story':
        return <Story onNavigate={handleNavigate} />;
      case 'shop':
        return <Shop onAddToCart={handleAddToCart} onViewProduct={handleViewProduct} />;
      case 'contact':
        return <Contact />;
      case 'details':
        if (!selectedProduct) return <Shop onAddToCart={handleAddToCart} onViewProduct={handleViewProduct} />;
        return (
            <ProductDetails 
                product={selectedProduct} 
                onAddToCart={handleAddToCart}
                onBack={handleBackToShop} 
            />
        );
      case 'login':
        return <Login onNavigate={handleNavigate} onLoginSuccess={handleLoginSuccess} />;
      case 'register':
        return <Register onNavigate={handleNavigate} onLoginSuccess={handleLoginSuccess} />;
      case 'account':
        return user 
            ? <Account user={user} onLogout={handleLogout} onNavigate={handleNavigate} /> 
            : <Login onNavigate={handleNavigate} onLoginSuccess={handleLoginSuccess} />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  // Calculate totals
  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="flex flex-col min-h-screen">
      <Header 
        cartCount={cartCount} 
        cartTotal={cartTotal}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigate={handleNavigate}
        currentPage={currentPage}
        user={user}
        onLogout={handleLogout}
      />
      
      <main className="flex-grow">
        {renderPage()}
      </main>

      <Footer onNavigate={handleNavigate} />

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        onRemove={handleRemoveFromCart}
      />
    </div>
  );
};

export default App;
