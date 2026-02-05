import { useState, useEffect } from 'react';
// --- IMPORT YOUR LOCAL LOGO IMAGE HERE ---
import autoglowLogo from './assets/autoglow.png';

import {
  ShoppingBag, Home, Search, User, X, Truck, ChevronLeft,
  Package, MapPin, CreditCard, ChevronRight, Edit2, Plus, Trash2,
  CheckCircle, LayoutDashboard, Box, LogOut, Eye, Phone, Calendar, Lock, Zap,
  Instagram, Facebook, Twitter, Mail, ExternalLink, HelpCircle,
  MessageCircle, Youtube, FileText, Send, Settings, Globe, Save, Menu, LogIn
} from 'lucide-react';

// --- BACKEND API URL ---
const API_BASE_URL = 'https://autoglow-backend-11c8.onrender.com';

// --- CUSTOM ICONS ---

const TikTokIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const INITIAL_PRODUCTS = [
  { id: 1, name: "Bluetooth FM Transmitter", price: "15.00", category: "Bluetooth", image_url: "https://images.unsplash.com/photo-1562426509-5044a121aa49?auto=format&fit=crop&q=80&w=800", description: "Plug-and-play FM transmitter." },
  { id: 2, name: "Magnetic Phone Mount", price: "10.00", category: "Mount", image_url: "https://images.unsplash.com/photo-1620608620807-73595bd4d95b?auto=format&fit=crop&q=80&w=800", description: "Strong magnetic grip." },
  { id: 3, name: "Magic Cleaning Gel", price: "5.00", category: "Cleaning", image_url: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80&w=800", description: "Picks up dust easily." },
  { id: 4, name: "Interior Detailer Spray", price: "14.99", category: "Cleaning", image_url: "https://images.unsplash.com/photo-1527512860163-548c7c7f395c?auto=format&fit=crop&q=80&w=800", description: "Restores shine." },
  { id: 5, name: "Fast Car Charger 48W", price: "22.00", category: "Bluetooth", image_url: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800", description: "Dual port fast charging." }
];

function App() {
  // --- GLOBAL STATE ---
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // --- DYNAMIC STORE SETTINGS (Controlled by Admin) ---
  const [storeSettings, setStoreSettings] = useState({
    storeName: 'AutoGlow',
    phone: '+961 76 896 635',
    email: 'support@autoglow.lb',
    address: 'Beirut, Lebanon',
    whatsappLink: 'https://wa.me/96176896635',
    tiktokLink: 'https://tiktok.com',
    instagramLink: 'https://instagram.com',
    facebookLink: 'https://facebook.com',
    youtubeLink: 'https://youtube.com'
  });

  // --- USER APP STATES ---
  const [cart, setCart] = useState([]);
  const [activeTab, setActiveTab] = useState('home');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [activeProfileSection, setActiveProfileSection] = useState('main');
  const [userProfile, setUserProfile] = useState({ name: 'Guest User', phone: '', city: 'Beirut, Lebanon' });
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [savedCards, setSavedCards] = useState([]);
  const [selectedPayment, setSelectedPayment] = useState('cod');

  // Support & Modals
  const [supportModalType, setSupportModalType] = useState(null);

  // Card Form States
  const [showCardForm, setShowCardForm] = useState(false);
  const [newCard, setNewCard] = useState({ number: '', holder: '', expiry: '', cvv: '' });

  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({ name: '', phone: '', address: '' });

  // --- ADMIN APP STATES ---
  const [adminSection, setAdminSection] = useState('dashboard');
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showProductModal, setShowProductModal] = useState(false);
  const [selectedAdminOrder, setSelectedAdminOrder] = useState(null);

  // --- API FUNCTIONS ---
  
  // Fetch products from backend
  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/products`);
      if (!response.ok) throw new Error('Failed to fetch products');
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
      // Fallback to initial products if API fails
      setProducts(INITIAL_PRODUCTS);
    }
  };

  // Fetch orders from backend
  const fetchOrders = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/orders`);
      if (!response.ok) throw new Error('Failed to fetch orders');
      const data = await response.json();
      setOrders(data);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setOrders([]);
    }
  };

  // Fetch store settings from backend
  const fetchStoreSettings = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/settings`);
      if (!response.ok) throw new Error('Failed to fetch settings');
      const data = await response.json();
      if (data) setStoreSettings(data);
    } catch (error) {
      console.error('Error fetching settings:', error);
      // Use default settings if API fails
    }
  };

  // Fetch user profile from backend
  const fetchUserProfile = async () => {
    try {
      // You might want to implement authentication here
      // For now, we'll use localStorage or keep guest user
      const savedProfile = localStorage.getItem('autoglow_profile');
      if (savedProfile) {
        setUserProfile(JSON.parse(savedProfile));
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  // Initial data fetching
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      await Promise.all([
        fetchProducts(),
        fetchOrders(),
        fetchStoreSettings(),
        fetchUserProfile()
      ]);
      setIsLoading(false);
    };
    
    loadData();
  }, []);

  // AUTO-FILL CHECKOUT FORM
  useEffect(() => {
    if (showCheckout) {
      setFormData({
        name: userProfile.name !== 'Guest User' ? userProfile.name : '',
        phone: userProfile.phone,
        address: savedAddresses.length > 0 ? savedAddresses[0] : ''
      });
    }
  }, [showCheckout, userProfile, savedAddresses]);

  // --- ACTIONS ---

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    const total = cart.reduce((sum, item) => sum + Number(item.price), 0).toFixed(2);

    // 1. UPDATE PROFILE FROM CHECKOUT DATA (New Feature)
    if (formData.name) {
      const updatedProfile = {
        ...userProfile,
        name: formData.name,
        phone: formData.phone,
        city: formData.address || userProfile.city
      };
      setUserProfile(updatedProfile);
      
      // Save to localStorage
      localStorage.setItem('autoglow_profile', JSON.stringify(updatedProfile));
      
      // Add address to saved list if new
      if (formData.address && !savedAddresses.includes(formData.address)) {
        setSavedAddresses([formData.address, ...savedAddresses]);
      }
    }

    // 2. CREATE ORDER IN BACKEND
    const orderData = {
      date: new Date().toISOString(),
      items: cart,
      total,
      status: 'Processing',
      customer: { 
        name: formData.name, 
        phone: formData.phone, 
        address: formData.address 
      },
      paymentMethod: selectedPayment === 'cod' ? 'Cash on Delivery' : 'Credit Card'
    };

    try {
      const response = await fetch(`${API_BASE_URL}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData)
      });

      if (!response.ok) throw new Error('Failed to place order');
      
      const newOrder = await response.json();
      
      // Update local state
      setOrders([newOrder, ...orders]);
      setCart([]);
      setShowCheckout(false);

      // 3. REDIRECT TO ORDERS PAGE
      setActiveTab('profile');
      setActiveProfileSection('orders');
      alert("✅ Order Placed! Profile Updated.");
      
    } catch (error) {
      console.error('Error placing order:', error);
      alert("❌ Failed to place order. Please try again.");
    }
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const productData = {
      name: formData.get('name'),
      price: formData.get('price'),
      category: formData.get('category'),
      image_url: formData.get('image_url'),
      description: formData.get('description'),
    };

    try {
      let response;
      if (editingProduct) {
        // Update existing product
        response = await fetch(`${API_BASE_URL}/api/products/${editingProduct.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(productData)
        });
      } else {
        // Create new product
        response = await fetch(`${API_BASE_URL}/api/products`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(productData)
        });
      }

      if (!response.ok) throw new Error('Failed to save product');
      
      const savedProduct = await response.json();
      
      // Update local state
      if (editingProduct) {
        setProducts(products.map(p => p.id === savedProduct.id ? savedProduct : p));
      } else {
        setProducts([...products, savedProduct]);
      }
      
      setShowProductModal(false);
      setEditingProduct(null);
      
    } catch (error) {
      console.error('Error saving product:', error);
      alert("❌ Failed to save product. Please try again.");
    }
  };

  const handleDeleteProduct = async (id) => {
    if(!window.confirm("Are you sure?")) return;
    
    try {
      const response = await fetch(`${API_BASE_URL}/api/products/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Failed to delete product');
      
      // Update local state
      setProducts(products.filter(p => p.id !== id));
      
    } catch (error) {
      console.error('Error deleting product:', error);
      alert("❌ Failed to delete product. Please try again.");
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/orders/${orderId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (!response.ok) throw new Error('Failed to update order status');
      
      const updatedOrder = await response.json();
      
      // Update local state
      setOrders(orders.map(o => o.id === orderId ? updatedOrder : o));
      if(selectedAdminOrder && selectedAdminOrder.id === orderId) {
        setSelectedAdminOrder(updatedOrder);
      }
      
    } catch (error) {
      console.error('Error updating order status:', error);
      alert("❌ Failed to update order status. Please try again.");
    }
  };

  const handleAddNewCard = (e) => {
    e.preventDefault();
    if (newCard.number && newCard.expiry) {
        setSavedCards([...savedCards, { id: Date.now(), ...newCard }]);
        setNewCard({ number: '', holder: '', expiry: '', cvv: '' });
        setShowCardForm(false);
    }
  };

  const handleUpdateSettings = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newSettings = {
        storeName: formData.get('storeName'),
        phone: formData.get('phone'),
        email: formData.get('email'),
        address: formData.get('address'),
        whatsappLink: formData.get('whatsappLink'),
        tiktokLink: formData.get('tiktokLink'),
        instagramLink: formData.get('instagramLink'),
        facebookLink: formData.get('facebookLink'),
        youtubeLink: formData.get('youtubeLink'),
    };

    try {
      const response = await fetch(`${API_BASE_URL}/api/settings`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newSettings)
      });

      if (!response.ok) throw new Error('Failed to update settings');
      
      const updatedSettings = await response.json();
      setStoreSettings(updatedSettings);
      alert("✅ Store Settings Updated!");
      
    } catch (error) {
      console.error('Error updating settings:', error);
      alert("❌ Failed to update settings. Please try again.");
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    // Save to localStorage
    localStorage.setItem('autoglow_profile', JSON.stringify(userProfile));
    
    // You could also save to backend if you have user authentication
    // try {
    //   await fetch(`${API_BASE_URL}/api/user/profile`, {
    //     method: 'PUT',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(userProfile)
    //   });
    // } catch (error) {
    //   console.error('Error saving profile:', error);
    // }
    
    setActiveProfileSection('main');
  };

  const handleImageError = (e) => {
    e.target.src = "https://placehold.co/400x400/png?text=No+Image";
  };

  const handleSocialClick = (url) => { 
    if (url && url !== '#') {
      window.open(url, '_blank');
    }
  };

  // Loading state
  if (isLoading && !isAdminMode) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading AutoGlow...</p>
        </div>
      </div>
    );
  }

  // ==========================================
  //  ADMIN DASHBOARD
  // ==========================================
  if (isAdminMode) {
    const totalSales = orders.reduce((acc, curr) => acc + Number(curr.total), 0);

    return (
      <div className="min-h-screen bg-gray-100 flex font-sans text-gray-800">

        {/* SIDEBAR */}
        <div className="w-64 bg-gray-900 text-white flex flex-col fixed h-full z-20 hidden md:flex">
          <div className="p-6 border-b border-gray-800 flex items-center gap-2">
             <img src={autoglowLogo} className="h-8 w-auto object-contain" alt="AutoGlow Logo" />
            <div>
              <h1 className="text-lg font-bold tracking-wider leading-none">ADMIN</h1>
            </div>
          </div>
          <nav className="flex-1 p-4 space-y-2">
            <button onClick={() => setAdminSection('dashboard')} className={`flex items-center gap-3 w-full p-3 rounded-lg transition ${adminSection === 'dashboard' ? 'bg-blue-600' : 'text-gray-400 hover:bg-gray-800'}`}><LayoutDashboard size={20}/> Dashboard</button>
            <button onClick={() => setAdminSection('products')} className={`flex items-center gap-3 w-full p-3 rounded-lg transition ${adminSection === 'products' ? 'bg-blue-600' : 'text-gray-400 hover:bg-gray-800'}`}><Box size={20}/> Products</button>
            <button onClick={() => setAdminSection('orders')} className={`flex items-center gap-3 w-full p-3 rounded-lg transition ${adminSection === 'orders' ? 'bg-blue-600' : 'text-gray-400 hover:bg-gray-800'}`}>
              <Package size={20}/> Orders {orders.length > 0 && <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">{orders.length}</span>}
            </button>
            <div className="pt-4 mt-4 border-t border-gray-800">
               <button onClick={() => setAdminSection('settings')} className={`flex items-center gap-3 w-full p-3 rounded-lg transition ${adminSection === 'settings' ? 'bg-blue-600' : 'text-gray-400 hover:bg-gray-800'}`}><Settings size={20}/> Settings</button>
            </div>
          </nav>
          <div className="p-4 border-t border-gray-800">
            <button onClick={() => setIsAdminMode(false)} className="flex items-center gap-2 text-gray-400 hover:text-white transition"><LogOut size={18}/> Exit to Store</button>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="flex-1 md:ml-64 p-8 overflow-y-auto">
          <div className="flex justify-between items-center mb-8"><h2 className="text-2xl font-bold text-gray-800 capitalize">{adminSection}</h2> <button className="md:hidden text-gray-500"><Menu/></button></div>

          {/* DASHBOARD VIEW */}
          {adminSection === 'dashboard' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in">
                <div className="bg-white p-6 rounded-xl shadow-sm border"><p className="text-sm text-gray-500">Total Revenue</p><h3 className="text-3xl font-bold mt-1">${totalSales.toFixed(2)}</h3></div>
                <div className="bg-white p-6 rounded-xl shadow-sm border"><p className="text-sm text-gray-500">Total Orders</p><h3 className="text-3xl font-bold mt-1">{orders.length}</h3></div>
                <div className="bg-white p-6 rounded-xl shadow-sm border"><p className="text-sm text-gray-500">Active Products</p><h3 className="text-3xl font-bold mt-1">{products.length}</h3></div>
            </div>
          )}

          {/* SETTINGS VIEW */}
          {adminSection === 'settings' && (
             <div className="bg-white rounded-xl shadow-sm border p-8 max-w-2xl animate-in fade-in">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b">
                    <Globe className="text-blue-600"/>
                    <div>
                        <h3 className="font-bold text-lg">Business Information</h3>
                        <p className="text-sm text-gray-500">Update your footer and contact details instantly.</p>
                    </div>
                </div>
                <form onSubmit={handleUpdateSettings} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div><label className="text-xs font-bold text-gray-500 uppercase">Store Name</label><input required name="storeName" defaultValue={storeSettings.storeName} className="w-full p-3 border rounded-lg mt-1"/></div>
                        <div><label className="text-xs font-bold text-gray-500 uppercase">Phone Number</label><input required name="phone" defaultValue={storeSettings.phone} className="w-full p-3 border rounded-lg mt-1"/></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div><label className="text-xs font-bold text-gray-500 uppercase">Email Address</label><input required name="email" defaultValue={storeSettings.email} className="w-full p-3 border rounded-lg mt-1"/></div>
                        <div><label className="text-xs font-bold text-gray-500 uppercase">Location</label><input required name="address" defaultValue={storeSettings.address} className="w-full p-3 border rounded-lg mt-1"/></div>
                    </div>

                    <div className="pt-4 border-t">
                        <h4 className="font-bold text-gray-800 mb-4">Social Media Links</h4>
                        <div className="space-y-3">
                            <div className="flex items-center gap-3"><MessageCircle size={18} className="text-green-500"/><input name="whatsappLink" defaultValue={storeSettings.whatsappLink} placeholder="WhatsApp Link" className="flex-1 p-2 border rounded text-sm"/></div>
                            <div className="flex items-center gap-3"><TikTokIcon size={18} /><input name="tiktokLink" defaultValue={storeSettings.tiktokLink} placeholder="TikTok Link" className="flex-1 p-2 border rounded text-sm"/></div>
                            <div className="flex items-center gap-3"><Instagram size={18} className="text-pink-500"/><input name="instagramLink" defaultValue={storeSettings.instagramLink} placeholder="Instagram Link" className="flex-1 p-2 border rounded text-sm"/></div>
                            <div className="flex items-center gap-3"><Facebook size={18} className="text-blue-600"/><input name="facebookLink" defaultValue={storeSettings.facebookLink} placeholder="Facebook Link" className="flex-1 p-2 border rounded text-sm"/></div>
                            <div className="flex items-center gap-3"><Youtube size={18} className="text-red-500"/><input name="youtubeLink" defaultValue={storeSettings.youtubeLink} placeholder="YouTube Link" className="flex-1 p-2 border rounded text-sm"/></div>
                        </div>
                    </div>

                    <div className="pt-4">
                        <button className="bg-black text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-gray-800 transition"><Save size={18}/> Save Changes</button>
                    </div>
                </form>
             </div>
          )}

          {/* PRODUCTS VIEW */}
          {adminSection === 'products' && (
            <div className="bg-white rounded-xl shadow-sm border overflow-hidden animate-in fade-in overflow-x-auto">
                <div className="p-6 border-b flex justify-between"><h3 className="font-bold">Inventory</h3><button onClick={() => { setEditingProduct(null); setShowProductModal(true); }} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2"><Plus size={16}/> Add Product</button></div>
                <table className="w-full text-left min-w-[600px]">
                  <thead className="bg-gray-50 text-gray-500 text-xs uppercase"><tr><th className="px-6 py-4">Product</th><th className="px-6 py-4">Category</th><th className="px-6 py-4">Price</th><th className="px-6 py-4 text-right">Actions</th></tr></thead>
                  <tbody className="divide-y divide-gray-100">
                    {products.map(p => (
                      <tr key={p.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 flex items-center gap-3">
                          <img
                            src={p.image_url}
                            onError={handleImageError}
                            className="w-10 h-10 rounded border object-cover bg-gray-50"
                            alt={p.name}
                          />
                          <span className="font-medium">{p.name}</span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500">{p.category}</td>
                        <td className="px-6 py-4 font-bold">${p.price}</td>
                        <td className="px-6 py-4 text-right"><button onClick={() => { setEditingProduct(p); setShowProductModal(true); }} className="text-blue-600 p-2"><Edit2 size={16}/></button><button onClick={() => handleDeleteProduct(p.id)} className="text-red-500 p-2"><Trash2 size={16}/></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
            </div>
          )}

          {/* ORDERS VIEW */}
          {adminSection === 'orders' && (
            <div className="bg-white rounded-xl shadow-sm border overflow-hidden animate-in fade-in overflow-x-auto">
                <div className="p-6 border-b"><h3 className="font-bold">Recent Orders</h3></div>
                {orders.length === 0 ? <div className="p-10 text-center text-gray-400">No orders yet.</div> : (
                  <table className="w-full text-left min-w-[600px]">
                    <thead className="bg-gray-50 text-gray-500 text-xs uppercase"><tr><th className="px-6 py-4">Order ID</th><th className="px-6 py-4">Customer</th><th className="px-6 py-4">Total</th><th className="px-6 py-4">Status</th><th className="px-6 py-4">Actions</th></tr></thead>
                    <tbody className="divide-y divide-gray-100">
                      {orders.map(order => (
                        <tr key={order.id} className="hover:bg-gray-50 transition">
                          <td className="px-6 py-4 font-mono text-sm">#{order.id}</td>
                          <td className="px-6 py-4"><div className="font-bold">{order.customer.name}</div><div className="text-xs text-gray-400">{order.customer.phone}</div></td>
                          <td className="px-6 py-4 font-bold">${order.total}</td>
                          <td className="px-6 py-4"><span className={`text-xs font-bold px-2 py-1 rounded ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{order.status}</span></td>
                          <td className="px-6 py-4"><button onClick={() => setSelectedAdminOrder(order)} className="text-blue-600 hover:underline text-sm font-bold flex items-center gap-1"><Eye size={14}/> View Full Details</button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
            </div>
          )}
        </div>

        {/* MODAL: PRODUCT EDIT */}
        {showProductModal && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center backdrop-blur-sm">
             <div className="bg-white rounded-2xl p-8 w-full max-w-lg shadow-2xl m-4">
                <h2 className="text-xl font-bold mb-6">{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
                <form onSubmit={handleSaveProduct} className="space-y-4">
                   <div className="grid grid-cols-2 gap-4">
                     <div><label className="text-xs font-bold text-gray-500">Name</label><input required name="name" defaultValue={editingProduct?.name} className="w-full p-3 border rounded-lg"/></div>
                     <div><label className="text-xs font-bold text-gray-500">Price</label><input required name="price" type="number" step="0.01" defaultValue={editingProduct?.price} className="w-full p-3 border rounded-lg"/></div>
                   </div>
                   <div><label className="text-xs font-bold text-gray-500">Category</label>
                      <select name="category" defaultValue={editingProduct?.category || 'Bluetooth'} className="w-full p-3 border rounded-lg">
                        <option value="Bluetooth">Bluetooth</option><option value="Mount">Mount</option><option value="Cleaning">Cleaning</option>
                      </select>
                   </div>
                   <div><label className="text-xs font-bold text-gray-500">Image URL</label><input required name="image_url" defaultValue={editingProduct?.image_url} className="w-full p-3 border rounded-lg"/></div>
                   <div><label className="text-xs font-bold text-gray-500">Description</label><textarea name="description" rows="3" defaultValue={editingProduct?.description} className="w-full p-3 border rounded-lg"></textarea></div>
                   <div className="flex gap-2"><button type="button" onClick={() => setShowProductModal(false)} className="flex-1 py-3 bg-gray-100 rounded-lg">Cancel</button><button className="flex-1 bg-blue-600 text-white font-bold py-3 rounded-lg">Save</button></div>
                </form>
             </div>
          </div>
        )}

        {/* MODAL: ORDER DETAILS */}
        {selectedAdminOrder && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center backdrop-blur-sm animate-in fade-in">
             <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden m-4">
                <div className="bg-gray-50 p-6 border-b flex justify-between items-center">
                    <div><h2 className="text-xl font-bold text-gray-900">Order #{selectedAdminOrder.id}</h2><p className="text-sm text-gray-500 flex items-center gap-2 mt-1"><Calendar size={14}/> {selectedAdminOrder.date}</p></div>
                    <button onClick={() => setSelectedAdminOrder(null)}><X size={24} className="text-gray-400 hover:text-black"/></button>
                </div>

                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Customer Info */}
                    <div>
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Customer Details</h4>
                        <div className="space-y-3">
                            <div className="flex items-center gap-3"><User size={18} className="text-gray-400"/><span className="font-medium">{selectedAdminOrder.customer.name}</span></div>
                            <div className="flex items-center gap-3"><Phone size={18} className="text-gray-400"/><span className="font-medium">{selectedAdminOrder.customer.phone}</span></div>
                            <div className="flex items-center gap-3"><MapPin size={18} className="text-gray-400"/><span className="font-medium">{selectedAdminOrder.customer.address}</span></div>
                        </div>
                    </div>
                    {/* Order Status & Payment */}
                    <div>
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Payment & Status</h4>
                        <div className="space-y-3">
                            <div className="flex items-center gap-3"><CreditCard size={18} className="text-gray-400"/><span className="font-medium">{selectedAdminOrder.paymentMethod}</span></div>
                            <div className="flex items-center gap-3"><Truck size={18} className="text-gray-400"/>
                                <select
                                  value={selectedAdminOrder.status}
                                  onChange={(e) => updateOrderStatus(selectedAdminOrder.id, e.target.value)}
                                  className="bg-white border border-gray-300 text-sm font-bold py-1 px-2 rounded cursor-pointer"
                                >
                                  <option value="Processing">Processing</option>
                                  <option value="Shipped">Shipped</option>
                                  <option value="Delivered">Delivered</option>
                                  <option value="Cancelled">Cancelled</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Items Table */}
                <div className="px-6 pb-6">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Items Purchased</h4>
                    <div className="border rounded-lg overflow-hidden">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-50 text-gray-500"><tr><th className="p-3">Item</th><th className="p-3 text-right">Price</th></tr></thead>
                            <tbody className="divide-y divide-gray-100">
                                {selectedAdminOrder.items.map((item, i) => (
                                    <tr key={i}>
                                        <td className="p-3 flex items-center gap-3">
                                          <img
                                            src={item.image_url}
                                            onError={handleImageError}
                                            className="w-8 h-8 rounded border object-cover"
                                            alt={item.name}
                                          />
                                          <span>{item.name}</span>
                                        </td>
                                        <td className="p-3 text-right font-medium">${item.price}</td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot className="bg-gray-50 font-bold">
                                <tr><td className="p-3 text-right">TOTAL</td><td className="p-3 text-right text-lg text-green-600">${selectedAdminOrder.total}</td></tr>
                            </tfoot>
                        </table>
                    </div>
                </div>

                <div className="p-4 border-t bg-gray-50 flex justify-end">
                    <button onClick={() => setSelectedAdminOrder(null)} className="bg-black text-white px-6 py-2 rounded-lg font-bold">Close</button>
                </div>
             </div>
          </div>
        )}

      </div>
    );
  }

  // ==========================================
  //  USER APP (MOBILE + WEB RESPONSIVE)
  // ==========================================

  const filteredProducts = activeCategory === 'All' ? products : products.filter(p => p.category === activeCategory);
  const searchResults = searchQuery === '' ? [] : products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const ProductCard = ({ product }) => (
    <div onClick={() => setSelectedProduct(product)} className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 flex flex-col h-full cursor-pointer hover:shadow-md transition-all active:scale-95">
      <div className="relative w-full h-32 bg-gray-50 rounded-lg mb-3 flex items-center justify-center overflow-hidden">
        <img
          src={product.image_url}
          alt={product.name}
          onError={handleImageError}
          className="w-full h-full object-cover"
        />
      </div>
      <h3 className="font-semibold text-gray-800 text-sm mb-1 line-clamp-2 leading-tight">{product.name}</h3>
      <div className="mt-auto flex justify-between items-center pt-2">
        <span className="font-bold text-lg text-gray-900">${product.price}</span>
        <button onClick={(e) => { e.stopPropagation(); setCart([...cart, product]); alert("Added!"); }} className="bg-black text-white p-2 rounded-full shadow-md hover:bg-gray-800"><ShoppingBag size={16} /></button>
      </div>
    </div>
  );

  return (
    // MAIN WRAPPER: Responsive Logic (Phone: max-w-md, Desktop: Full Width)
    <div className="min-h-screen bg-gray-50 pb-24 lg:pb-0 font-sans">
      <div className="mx-auto lg:max-w-7xl lg:px-6 max-w-md w-full h-full relative border-x lg:border-none shadow-2xl lg:shadow-none bg-gray-50 lg:bg-transparent">

        {/* HEADER */}
        {!selectedProduct && (
        <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md px-4 py-3 flex justify-between items-center shadow-sm border-b border-gray-100 lg:rounded-b-xl lg:px-8 lg:py-4">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <img
              src={autoglowLogo}
              alt="AutoGlow"
              className="h-10 w-auto object-contain"
              onError={(e) => {
                e.target.style.display='none';
                console.error("Image missing! Check src/assets/autoglow.png");
              }}
            />
            <h1 className="font-bold text-xl tracking-tight text-gray-900">{storeSettings.storeName}</h1>
          </div>

          {/* DESKTOP NAVIGATION (Hidden on Mobile) */}
          <div className="hidden lg:flex items-center gap-8 font-medium text-sm text-gray-500">
             <button onClick={() => setActiveTab('home')} className={`hover:text-black transition ${activeTab==='home'?'text-black font-bold':''}`}>Home</button>
             <button onClick={() => setActiveTab('search')} className={`hover:text-black transition ${activeTab==='search'?'text-black font-bold':''}`}>Search</button>
             <button onClick={() => setActiveTab('profile')} className={`hover:text-black transition ${activeTab==='profile'?'text-black font-bold':''}`}>Profile</button>
             <button onClick={() => setActiveTab('cart')} className={`flex items-center gap-2 bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800 transition ${activeTab==='cart'?'ring-2 ring-offset-2 ring-black':''}`}>
                <ShoppingBag size={18}/> Cart {cart.length > 0 && <span className="bg-white text-black text-xs px-1.5 rounded-full font-bold">{cart.length}</span>}
             </button>
          </div>
        </div>
        )}

        {/* 1. PRODUCT DETAILS (Responsive: Full Screen Mobile / Modal Desktop) */}
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-white lg:bg-black/60 lg:backdrop-blur-sm animate-in fade-in duration-200">
             {/* Desktop Wrapper for Modal Effect */}
             <div className="w-full h-full lg:h-auto lg:max-w-4xl lg:bg-white lg:rounded-3xl lg:shadow-2xl lg:overflow-hidden relative flex flex-col lg:flex-row">

                {/* Mobile Header Buttons (Absolute) */}
                <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-10 lg:hidden">
                  <button onClick={() => setSelectedProduct(null)} className="bg-white/80 backdrop-blur p-2 rounded-full shadow-sm"><ChevronLeft size={24}/></button>
                  <button className="bg-white/80 backdrop-blur p-2 rounded-full shadow-sm"><ShoppingBag size={24} onClick={() => { setSelectedProduct(null); setActiveTab('cart'); }}/></button>
                </div>

                {/* Close Button Desktop */}
                <button onClick={() => setSelectedProduct(null)} className="hidden lg:block absolute top-4 right-4 z-20 bg-gray-100 p-2 rounded-full hover:bg-gray-200"><X size={20}/></button>

                {/* Left: Image */}
                <div className="h-[45vh] lg:h-[500px] lg:w-1/2 bg-gray-100 flex items-center justify-center p-0 overflow-hidden relative">
                  <img
                    src={selectedProduct.image_url}
                    onError={handleImageError}
                    className="w-full h-full object-cover"
                    alt={selectedProduct.name}
                  />
                </div>

                {/* Right: Details */}
                <div className="p-6 -mt-6 bg-white rounded-t-3xl relative z-0 min-h-[50vh] lg:min-h-0 lg:w-1/2 lg:mt-0 lg:rounded-none lg:p-10 flex flex-col shadow-[0_-5px_20px_rgba(0,0,0,0.05)] lg:shadow-none">
                  <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6 lg:hidden"></div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">{selectedProduct.name}</h1>
                  <div className="flex items-center gap-2 mb-6"><span className="text-2xl font-bold text-green-600">${selectedProduct.price}</span><span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-md">In Stock</span></div>
                  <h3 className="font-bold text-gray-800 mb-2">Description</h3>
                  <p className="text-gray-500 leading-relaxed mb-8 flex-1">{selectedProduct.description || "Premium quality car accessory."}</p>

                  <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t max-w-md mx-auto lg:static lg:border-none lg:p-0 lg:max-w-none">
                    <button onClick={() => { setCart([...cart, selectedProduct]); setSelectedProduct(null); alert("Added!"); }} className="w-full bg-black text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg hover:bg-gray-800 transition">Add to Cart <ShoppingBag size={20}/></button>
                  </div>
                </div>
             </div>
          </div>
        )}

        {/* 2. HOME */}
        {!selectedProduct && activeTab === 'home' && (
          <div className="p-4 space-y-6 animate-in fade-in">
            {/* Hero Banner */}
            <div className="bg-gray-900 rounded-2xl p-6 lg:p-10 text-white shadow-xl relative overflow-hidden flex flex-col justify-center">
               <div className="relative z-10">
                 <div className="flex items-center gap-2 mb-1 opacity-80"><Zap size={16} className="text-yellow-400"/> <span className="text-xs font-bold tracking-wider">NEW ARRIVALS</span></div>
                 <h2 className="text-3xl lg:text-5xl font-extrabold leading-tight mb-4">Experience <br/>{storeSettings.storeName}</h2>
                 <button onClick={() => setActiveCategory('All')} className="bg-white text-black text-xs lg:text-sm font-bold px-5 py-2.5 rounded-full mt-2 hover:bg-gray-200 transition">Shop Now</button>
               </div>
               <div className="absolute -right-5 -bottom-10 w-40 h-40 lg:w-96 lg:h-96 bg-gradient-to-tr from-cyan-500 to-purple-500 rounded-full blur-3xl opacity-50"></div>
            </div>

            {/* Categories */}
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar lg:justify-center">
              {['All', 'Bluetooth', 'Mount', 'Cleaning'].map((cat) => (
                <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${activeCategory === cat ? 'bg-black text-white' : 'bg-white text-gray-600 border hover:bg-gray-50'}`}>{cat}</button>
              ))}
            </div>

            {/* Product Grid (Responsive: 2 cols Mobile -> 4 cols Desktop) */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-8 mb-4">
               {filteredProducts.length > 0 ? filteredProducts.map(p => <ProductCard key={p.id} product={p} />) : <div className="col-span-2 text-center text-gray-400 py-10">No products in this category.</div>}
            </div>

            {/* --- FOOTER --- */}
            <div className="bg-gray-900 text-white rounded-2xl p-6 lg:p-10 shadow-xl mt-10">
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-8">
                  <div className="lg:max-w-xs">
                    <div className="flex items-center gap-2 mb-4">
                      <img src={autoglowLogo} className="h-8 w-auto object-contain" alt="Logo"/>
                      <span className="font-bold text-xl tracking-tight">{storeSettings.storeName}</span>
                    </div>
                    <p className="text-gray-400 text-xs leading-relaxed mb-6">
                      Premium car accessories delivered to your doorstep. Elevating your driving experience across Lebanon.
                    </p>
                    <button onClick={() => handleSocialClick(storeSettings.whatsappLink)} className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 mb-6 transition-colors shadow-lg">
                       <MessageCircle size={20} fill="white" className="text-white"/> Chat on WhatsApp
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-8 lg:gap-16">
                    <div>
                       <h3 className="font-bold text-sm mb-3">Shop</h3>
                       <ul className="space-y-2 text-xs text-gray-400">
                          <li onClick={() => setActiveCategory('Bluetooth')} className="cursor-pointer hover:text-white transition">Bluetooth</li>
                          <li onClick={() => setActiveCategory('Mount')} className="cursor-pointer hover:text-white transition">Mounts</li>
                          <li onClick={() => setActiveCategory('Cleaning')} className="cursor-pointer hover:text-white transition">Car Care</li>
                       </ul>
                    </div>
                    <div>
                       <h3 className="font-bold text-sm mb-3">Support</h3>
                       <ul className="space-y-2 text-xs text-gray-400">
                          <li onClick={() => { setActiveTab('profile'); setActiveProfileSection('orders'); window.scrollTo(0,0); }} className="flex items-center gap-2 cursor-pointer hover:text-white transition"><Truck size={12}/> Track Order</li>
                          <li onClick={() => setSupportModalType('returns')} className="flex items-center gap-2 cursor-pointer hover:text-white transition"><ExternalLink size={12}/> Returns Policy</li>
                          <li onClick={() => setSupportModalType('help')} className="flex items-center gap-2 cursor-pointer hover:text-white transition"><HelpCircle size={12}/> Help Center</li>
                       </ul>
                    </div>
                  </div>

                  <div className="border-t border-gray-800 pt-6 lg:border-t-0 lg:pt-0">
                     <h3 className="font-bold text-sm mb-3">Contact Us</h3>
                     <div className="space-y-3 text-xs text-gray-400">
                        <div className="flex items-center gap-3"><MapPin size={16} className="text-gray-500"/> {storeSettings.address}</div>
                        <div className="flex items-center gap-3"><Phone size={16} className="text-gray-500"/> {storeSettings.phone}</div>
                        <div className="flex items-center gap-3"><Mail size={16} className="text-gray-500"/> {storeSettings.email}</div>
                     </div>
                  </div>
                </div>

                <div className="flex justify-between items-center border-t border-gray-800 pt-6 mt-8">
                   <div className="flex gap-4">
                      <button onClick={() => handleSocialClick(storeSettings.tiktokLink)} className="p-2 bg-gray-800 rounded-full hover:bg-black hover:text-[#ff0050] transition"><TikTokIcon size={18} /></button>
                      <button onClick={() => handleSocialClick(storeSettings.instagramLink)} className="p-2 bg-gray-800 rounded-full hover:bg-gradient-to-tr hover:from-yellow-400 hover:via-red-500 hover:to-purple-500 transition"><Instagram size={18} /></button>
                      <button onClick={() => handleSocialClick(storeSettings.facebookLink)} className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 transition"><Facebook size={18} /></button>
                      <button onClick={() => handleSocialClick(storeSettings.youtubeLink)} className="p-2 bg-gray-800 rounded-full hover:bg-red-600 transition"><Youtube size={18} /></button>
                   </div>
                   <p className="text-[10px] text-gray-600">© 2026 {storeSettings.storeName}</p>
                </div>
            </div>
            {/* --- FOOTER END --- */}
          </div>
        )}

        {/* 3. SEARCH */}
        {!selectedProduct && activeTab === 'search' && (
          <div className="p-4 animate-in fade-in max-w-2xl mx-auto w-full">
            <div className="relative mb-6">
               <Search className="absolute left-4 top-3.5 text-gray-400" size={20}/>
               <input autoFocus placeholder="Search..." className="w-full pl-12 p-3.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-black" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}/>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">{searchResults.map(p => <ProductCard key={p.id} product={p} />)}</div>
          </div>
        )}

        {/* 4. CART */}
        {!selectedProduct && activeTab === 'cart' && (
          <div className="p-4 animate-in fade-in max-w-2xl mx-auto w-full">
            <h2 className="text-2xl font-bold mb-6">My Cart</h2>
            {cart.length === 0 ? <div className="text-center py-20 text-gray-400">Empty</div> : (
              <>
                <div className="space-y-4 mb-24">
                  {cart.map((item, i) => (
                    <div key={i} className="flex gap-4 bg-white p-3 rounded-xl shadow-sm border items-center">
                      <img
                        src={item.image_url}
                        onError={handleImageError}
                        className="w-16 h-16 object-cover bg-gray-50 rounded"
                        alt={item.name}
                      />
                      <div className="flex-1"><h4 className="font-bold">{item.name}</h4><p className="text-green-600 font-bold">${item.price}</p></div>
                      <button onClick={() => {const n=[...cart];n.splice(i,1);setCart(n)}}><X size={18} className="text-gray-400 hover:text-red-500"/></button>
                    </div>
                  ))}
                </div>
                <div className="fixed bottom-[70px] lg:bottom-10 left-0 right-0 bg-white p-4 border-t max-w-md lg:max-w-2xl mx-auto lg:rounded-xl lg:shadow-xl lg:border">
                  <div className="flex justify-between mb-4 font-bold text-xl"><span>Total</span><span>${cart.reduce((a,b)=>a+Number(b.price),0).toFixed(2)}</span></div>
                  <button onClick={() => setShowCheckout(true)} className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition">Checkout</button>
                </div>
              </>
            )}
          </div>
        )}

        {/* 5. PROFILE */}
        {!selectedProduct && activeTab === 'profile' && (
          <div className="p-4 animate-in fade-in max-w-2xl mx-auto w-full">
            {activeProfileSection === 'main' && (
              <>
                <h2 className="text-2xl font-bold mb-6">Profile</h2>
                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center"><User size={28} className="text-gray-500"/></div>
                    <div>
                        <h3 className="font-bold text-lg">{userProfile.name}</h3>
                        <p className="text-sm text-gray-500">{userProfile.city}</p>
                    </div>
                  </div>
                  {/* Toggle: If guest, show "Login", if user, show "Edit" */}
                  {userProfile.name === 'Guest User' ? (
                     <button onClick={() => setActiveProfileSection('edit')} className="px-4 py-2 bg-black text-white text-xs font-bold rounded-lg hover:bg-gray-800 flex items-center gap-2"><LogIn size={14}/> Setup Profile</button>
                  ) : (
                     <button onClick={() => setActiveProfileSection('edit')} className="p-2 bg-gray-50 rounded-full hover:bg-gray-200"><Edit2 size={16}/></button>
                  )}
                </div>

                <div className="space-y-3">
                  <button onClick={() => setActiveProfileSection('orders')} className="w-full bg-white p-4 rounded-xl border border-gray-100 flex justify-between items-center hover:bg-gray-50"><div className="flex items-center gap-3"><Package size={20} className="text-blue-500"/> <span className="font-medium">My Orders</span></div><ChevronRight size={16} className="text-gray-300"/></button>
                  <button onClick={() => setActiveProfileSection('addresses')} className="w-full bg-white p-4 rounded-xl border border-gray-100 flex justify-between items-center hover:bg-gray-50"><div className="flex items-center gap-3"><MapPin size={20} className="text-red-500"/> <span className="font-medium">Addresses</span></div><ChevronRight size={16} className="text-gray-300"/></button>
                  <button onClick={() => setActiveProfileSection('payments')} className="w-full bg-white p-4 rounded-xl border border-gray-100 flex justify-between items-center hover:bg-gray-50"><div className="flex items-center gap-3"><CreditCard size={20} className="text-green-500"/> <span className="font-medium">Payment Methods</span></div><ChevronRight size={16} className="text-gray-300"/></button>
                </div>
                <p onClick={() => setShowAdminLogin(true)} className="text-center text-xs text-gray-300 mt-10 cursor-pointer hover:text-gray-500">Version 1.0.0 (Admin Access)</p>
              </>
            )}

            {activeProfileSection === 'orders' && (
              <div className="animate-in slide-in-from-right">
                <button onClick={() => setActiveProfileSection('main')} className="flex items-center gap-1 text-gray-500 mb-4 font-medium"><ChevronLeft size={18}/> Back</button>
                <h2 className="text-2xl font-bold mb-6">My Orders</h2>
                {orders.length === 0 ? <div className="text-center text-gray-400 py-10">No orders yet.</div> : orders.map(o => (
                  <div key={o.id} className="bg-white p-4 rounded-xl border mb-3">
                    <div className="flex justify-between mb-2"><span className="font-bold text-sm">Order #{o.id}</span><span className={`text-[10px] font-bold px-2 py-1 rounded ${o.status==='Delivered'?'bg-green-100 text-green-700':'bg-yellow-100 text-yellow-700'}`}>{o.status}</span></div>
                    <p className="text-gray-500 text-sm">{o.items.length} items • ${o.total}</p>
                  </div>
                ))}
              </div>
            )}

             {activeProfileSection === 'edit' && (
              <div className="animate-in slide-in-from-right">
                 <button onClick={() => setActiveProfileSection('main')} className="flex items-center gap-1 text-gray-500 mb-4 font-medium"><ChevronLeft size={18}/> Back</button>
                 <h2 className="text-2xl font-bold mb-6">Edit Profile</h2>
                 <form onSubmit={handleSaveProfile} className="space-y-4">
                   <div><label className="text-xs font-bold text-gray-500">Name</label><input required value={userProfile.name} onChange={e => setUserProfile({...userProfile, name: e.target.value})} className="w-full p-3 bg-white border rounded-xl"/></div>
                   <div><label className="text-xs font-bold text-gray-500">Phone</label><input value={userProfile.phone} onChange={e => setUserProfile({...userProfile, phone: e.target.value})} className="w-full p-3 bg-white border rounded-xl"/></div>
                   <div><label className="text-xs font-bold text-gray-500">City</label><input value={userProfile.city} onChange={e => setUserProfile({...userProfile, city: e.target.value})} className="w-full p-3 bg-white border rounded-xl"/></div>
                   <button className="w-full bg-black text-white py-3 rounded-xl font-bold mt-4">Save Changes</button>
                 </form>
              </div>
            )}

            {activeProfileSection === 'addresses' && (
               <div className="animate-in slide-in-from-right">
                 <button onClick={() => setActiveProfileSection('main')} className="flex items-center gap-1 text-gray-500 mb-4 font-medium"><ChevronLeft size={18}/> Back</button>
                 <h2 className="text-2xl font-bold mb-6">My Addresses</h2>
                 {savedAddresses.map((addr, i) => (
                     <div key={i} className="bg-white p-4 rounded-xl border mb-2 flex justify-between items-center"><div className="flex items-center gap-3"><MapPin size={20} className="text-red-500"/><span className="font-medium">{addr}</span></div></div>
                 ))}
                 <form onSubmit={(e) => {e.preventDefault(); if(e.target[0].value) setSavedAddresses([...savedAddresses, e.target[0].value]); e.target.reset();}} className="flex gap-2 mt-4"><input required placeholder="New Address" className="flex-1 p-3 bg-white border rounded-xl"/><button className="bg-black text-white p-3 rounded-xl"><Plus size={24}/></button></form>
               </div>
            )}

            {/* PAYMENT METHODS SECTION */}
            {activeProfileSection === 'payments' && (
               <div className="animate-in slide-in-from-right">
                 <button onClick={() => setActiveProfileSection('main')} className="flex items-center gap-1 text-gray-500 mb-4 font-medium"><ChevronLeft size={18}/> Back</button>
                 <h2 className="text-2xl font-bold mb-6">Payment Methods</h2>

                 {/* Saved List */}
                 <div onClick={() => setSelectedPayment('cod')} className={`p-4 rounded-xl border mb-3 flex justify-between items-center ${selectedPayment === 'cod' ? 'bg-green-50 border-green-500' : 'bg-white'}`}><span className="font-bold">Cash on Delivery</span>{selectedPayment === 'cod' && <CheckCircle size={20} className="text-green-600"/>}</div>
                 {savedCards.map(card => (
                     <div key={card.id} onClick={() => setSelectedPayment(card.id)} className={`p-4 rounded-xl border mb-3 flex justify-between items-center ${selectedPayment === card.id ? 'bg-blue-50 border-blue-500' : 'bg-white'}`}>
                         <div className="flex items-center gap-3">
                             <div className="w-8 h-5 bg-gray-200 rounded border"></div>
                             <div><p className="font-bold text-sm">•••• {card.number.slice(-4)}</p><p className="text-[10px] text-gray-500">Exp: {card.expiry}</p></div>
                         </div>
                         {selectedPayment === card.id && <CheckCircle size={20} className="text-blue-600"/>}
                     </div>
                 ))}

                 {/* ADD CARD FORM */}
                 {!showCardForm ? (
                     <button onClick={() => setShowCardForm(true)} className="w-full border-dashed border-2 border-gray-300 p-4 rounded-xl font-bold text-gray-400 flex items-center justify-center gap-2 hover:bg-gray-50 transition">
                         <Plus size={20}/> Add New Card
                     </button>
                 ) : (
                     <div className="bg-gray-900 text-white p-5 rounded-2xl shadow-xl animate-in fade-in zoom-in-95 duration-300">
                         <div className="flex justify-between items-center mb-4"><h3 className="font-bold text-sm tracking-wider">NEW CARD</h3><CreditCard size={20} className="text-gray-400"/></div>
                         <form onSubmit={handleAddNewCard} className="space-y-3">
                             <div><label className="text-[10px] text-gray-400 uppercase">Card Number</label><input required placeholder="0000 0000 0000 0000" className="w-full bg-gray-800 border-none rounded-lg p-2 text-white placeholder-gray-600 focus:ring-1 focus:ring-blue-500 font-mono" value={newCard.number} onChange={e => setNewCard({...newCard, number: e.target.value})}/></div>
                             <div><label className="text-[10px] text-gray-400 uppercase">Card Holder</label><input required placeholder="JOHN DOE" className="w-full bg-gray-800 border-none rounded-lg p-2 text-white placeholder-gray-600 focus:ring-1 focus:ring-blue-500 uppercase" value={newCard.holder} onChange={e => setNewCard({...newCard, holder: e.target.value})}/></div>
                             <div className="flex gap-3">
                                 <div className="flex-1"><label className="text-[10px] text-gray-400 uppercase">Expiry</label><input required placeholder="MM/YY" className="w-full bg-gray-800 border-none rounded-lg p-2 text-white placeholder-gray-600 focus:ring-1 focus:ring-blue-500 text-center" value={newCard.expiry} onChange={e => setNewCard({...newCard, expiry: e.target.value})}/></div>
                                 <div className="flex-1"><label className="text-[10px] text-gray-400 uppercase">CVV</label><div className="relative"><input required placeholder="123" className="w-full bg-gray-800 border-none rounded-lg p-2 text-white placeholder-gray-600 focus:ring-1 focus:ring-blue-500 text-center" value={newCard.cvv} onChange={e => setNewCard({...newCard, cvv: e.target.value})}/><Lock size={12} className="absolute right-2 top-3 text-gray-500"/></div></div>
                             </div>
                             <div className="flex gap-2 mt-2 pt-2">
                                 <button type="button" onClick={() => setShowCardForm(false)} className="flex-1 py-2 rounded-lg text-xs font-bold text-gray-400 hover:text-white">Cancel</button>
                                 <button className="flex-1 bg-white text-black py-2 rounded-lg text-xs font-bold hover:bg-gray-200">Save Card</button>
                             </div>
                         </form>
                     </div>
                 )}
               </div>
            )}
          </div>
        )}

        {/* SUPPORT MODAL (Help / Returns) */}
        {supportModalType && (
          <div className="fixed inset-0 bg-black/60 z-[70] flex items-center justify-center backdrop-blur-sm animate-in fade-in">
             <div className="bg-white rounded-2xl p-6 w-[90%] max-w-sm shadow-2xl relative">
                <button onClick={() => setSupportModalType(null)} className="absolute right-4 top-4 text-gray-400 hover:text-black"><X size={20}/></button>

                {supportModalType === 'help' && (
                  <>
                    <div className="flex items-center gap-3 mb-4 text-blue-600"><HelpCircle size={28}/> <h2 className="text-xl font-bold text-black">Help Center</h2></div>
                    <div className="space-y-4 text-sm text-gray-600">
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">How do I track my order?</h4>
                        <p>Go to your Profile and click on "My Orders" to see real-time status updates.</p>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">What payment methods do you accept?</h4>
                        <p>We accept Cash on Delivery (COD) anywhere in Lebanon, and major Credit Cards.</p>
                      </div>
                      <button onClick={() => handleSocialClick(storeSettings.whatsappLink)} className="w-full mt-2 bg-black text-white py-3 rounded-lg font-bold">Contact Support</button>
                    </div>
                  </>
                )}

                {supportModalType === 'returns' && (
                  <>
                     <div className="flex items-center gap-3 mb-4 text-red-500"><FileText size={28}/> <h2 className="text-xl font-bold text-black">Return Policy</h2></div>
                     <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
                       <p>We want you to love your AutoGlow purchase. If you are not satisfied, you can return items within <span className="font-bold text-black">14 days</span> of delivery.</p>
                       <ul className="list-disc pl-4 space-y-1">
                         <li>Items must be unused and in original packaging.</li>
                         <li>Return shipping fees may apply.</li>
                         <li>Refunds are processed within 5-7 business days.</li>
                       </ul>
                       <p className="text-xs text-gray-400 mt-2">To start a return, please contact us on WhatsApp.</p>
                       <button onClick={() => handleSocialClick(storeSettings.whatsappLink)} className="w-full mt-2 bg-green-500 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2"><MessageCircle size={18}/> Start Return</button>
                     </div>
                  </>
                )}
             </div>
          </div>
        )}

        {/* CHECKOUT MODAL */}
        {showCheckout && (
          <div className="fixed inset-0 bg-black/60 z-[60] flex items-end sm:items-center justify-center backdrop-blur-sm animate-in fade-in">
            <div className="bg-white w-full max-w-md sm:rounded-2xl rounded-t-2xl p-6 shadow-2xl animate-in slide-in-from-bottom-10">
              <div className="flex justify-between items-center mb-6 border-b pb-4"><h3 className="font-bold text-lg">Checkout</h3><button onClick={() => setShowCheckout(false)}><X size={20}/></button></div>
              <form onSubmit={handlePlaceOrder} className="space-y-4">
                <input required placeholder="Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-3.5 bg-gray-50 rounded-xl border"/>
                <input required placeholder="Phone" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full p-3.5 bg-gray-50 rounded-xl border"/>
                <input required placeholder="Address" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full p-3.5 bg-gray-50 rounded-xl border"/>
                <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg text-sm text-gray-500"><span>Payment Method</span><span className="font-bold text-black">{selectedPayment === 'cod' ? 'Cash on Delivery' : 'Credit Card'}</span></div>
                <button className="w-full bg-green-600 text-white font-bold py-4 rounded-xl mt-4">CONFIRM ORDER</button>
              </form>
            </div>
          </div>
        )}

        {/* ADMIN LOGIN MODAL */}
        {showAdminLogin && (
          <div className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center backdrop-blur-md animate-in fade-in">
             <div className="bg-white p-8 rounded-2xl w-80 shadow-2xl text-center">
                <h2 className="text-xl font-bold mb-2">Admin Access</h2>
                <p className="text-xs text-gray-400 mb-6">Enter PIN (2004)</p>
                <input type="password" autoFocus className="w-full p-4 text-center text-2xl tracking-[10px] bg-gray-100 rounded-xl border-none focus:ring-2 focus:ring-black mb-4" maxLength={4}
                  onChange={(e) => { if(e.target.value === '2004') { setIsAdminMode(true); setShowAdminLogin(false); } }}
                />
                <button onClick={() => setShowAdminLogin(false)} className="text-sm text-gray-500 underline">Cancel</button>
             </div>
          </div>
        )}

        {/* BOTTOM NAV (HIDDEN ON DESKTOP) */}
        {!selectedProduct && !showCheckout && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2 px-6 flex justify-between items-center z-50 max-w-md mx-auto pb-safe lg:hidden">
          <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center gap-1 p-2 ${activeTab==='home'?'text-black':'text-gray-400'}`}><Home size={24}/><span className="text-[10px]">Home</span></button>
          <button onClick={() => setActiveTab('search')} className={`flex flex-col items-center gap-1 p-2 ${activeTab==='search'?'text-black':'text-gray-400'}`}><Search size={24}/><span className="text-[10px]">Search</span></button>
          <button onClick={() => setActiveTab('cart')} className={`flex flex-col items-center gap-1 p-2 ${activeTab==='cart'?'text-black':'text-gray-400'}`}><div className="relative"><ShoppingBag size={24}/>{cart.length>0&&<span className="absolute -top-1 -right-1 bg-red-600 w-2.5 h-2.5 rounded-full"></span>}</div><span className="text-[10px]">Cart</span></button>
          <button onClick={() => setActiveTab('profile')} className={`flex flex-col items-center gap-1 p-2 ${activeTab==='profile'?'text-black':'text-gray-400'}`}><User size={24}/><span className="text-[10px]">Profile</span></button>
        </div>
        )}

      </div>
    </div>
  );
}

export default App;