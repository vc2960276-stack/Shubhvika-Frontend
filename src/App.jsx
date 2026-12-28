
import React, { useEffect } from 'react';

import {
    BrowserRouter,
    Routes,
    Route,
    Link,
    useLocation,
} from 'react-router-dom';

import { AuthProvider } from './context/AuthContext.jsx';
import SiteLayout from './components/Layout.jsx';

// ======================================================
// PUBLIC PAGES
// ======================================================

import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Quality from './pages/Quality.jsx';
import Products from './pages/Products.jsx';
import Contact from './pages/Contact.jsx';
import Terms from './pages/Terms.jsx';
import Privacy from './pages/Privacy.jsx';
import Auth from './pages/Auth.jsx';

// ======================================================
// LEGAL POLICY PAGES
// ======================================================

import ShippingPolicy from './pages/ShippingPolicy.jsx';
import CancellationPolicy from './pages/CancellationPolicy.jsx';
import GrievanceRedressal from './pages/GrievanceRedressal.jsx';
import Disclaimer from './pages/Disclaimer.jsx';
import SellerPolicy from './pages/SellerPolicy.jsx';
import ReturnRefundPolicy from './pages/ReturnRefundPolicy.jsx';
import PaymentPolicy from './pages/PaymentPolicy.jsx';
import CookiePolicy from './pages/CookiePolicy.jsx';
import IntellectualProperty from './pages/IntellectualProperty.jsx';
import BulkOrderTerms from './pages/BulkOrderTerms.jsx';
import FAQs from './pages/FAQs.jsx';

// ======================================================
// SHOPPING PAGES
// ======================================================

import {
    ProductDetail,
    Cart,
    Checkout,
    Account,
} from './pages/Shop.jsx';

// ======================================================
// ADMIN LAYOUT, ORDERS AND ENQUIRIES
// ======================================================

import AdminLayout from './pages/AdminLayout.jsx';
import AdminOrders from './pages/AdminOrders.jsx';
import AdminEnquiries from './pages/AdminEnquiries.jsx';

// ======================================================
// SEPARATE ADMIN PAGES
// ======================================================

// Dashboard
import AdminHome from './pages/AdminDashboardPage.jsx';
import AdminAddProduct from './pages/AdminAddProduct.jsx';
import AdminEditProduct from './pages/AdminEditProduct.jsx';

// Product Management
import AdminProducts from './pages/AdminProducts.jsx';

// Category Management
import AdminCategories from './pages/AdminCategories.jsx';

// ======================================================
// SCROLL TO TOP
// ======================================================

function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'instant',
        });
    }, [pathname]);

    return null;
}

// ======================================================
// 404 PAGE
// ======================================================

function NotFound() {
    return (
        <div className="min-h-[70vh] flex items-center justify-center px-4 bg-gray-50">

            <div className="text-center max-w-lg">

                <h1 className="text-8xl font-extrabold text-green-800">
                    404
                </h1>

                <h2 className="text-2xl font-bold text-gray-900 mt-4">
                    Page Not Found
                </h2>

                <p className="text-gray-500 mt-3 leading-7">
                    Sorry, the page you are looking for does not exist
                    or may have been moved.
                </p>

                <Link
                    to="/"
                    className="inline-flex items-center justify-center mt-7 px-7 py-3 rounded-lg bg-green-800 text-white font-bold hover:bg-green-700 transition"
                >
                    Back to Home
                </Link>

            </div>

        </div>
    );
}

// ======================================================
// MAIN APP
// ======================================================

function App() {
    return (
        <AuthProvider>

            <BrowserRouter
                future={{
                    v7_startTransition: true,
                    v7_relativeSplatPath: true,
                }}
            >

                <ScrollToTop />

                <Routes>

                    {/* ======================================
                        PUBLIC WEBSITE
                    ====================================== */}

                    <Route element={<SiteLayout />}>

                        <Route
                            index
                            element={<Home />}
                        />

                        <Route
                            path="about"
                            element={<About />}
                        />

                        <Route
                            path="quality"
                            element={<Quality />}
                        />

                        {/* PRODUCT CATALOGUE */}

                        <Route
                            path="products"
                            element={<Products />}
                        />

                        <Route
                            path="products/:id"
                            element={<ProductDetail />}
                        />

                        {/* CONTACT */}

                        <Route
                            path="contact"
                            element={<Contact />}
                        />

                        {/* AUTHENTICATION */}

                        <Route
                            path="login"
                            element={<Auth />}
                        />

                        <Route
                            path="register"
                            element={<Auth mode="register" />}
                        />

                        {/* SHOPPING */}

                        <Route
                            path="cart"
                            element={<Cart />}
                        />

                        <Route
                            path="checkout"
                            element={<Checkout />}
                        />

                        <Route
                            path="account"
                            element={<Account />}
                        />

                        {/* ======================================
                            LEGAL PAGES
                        ====================================== */}

                        <Route
                            path="terms"
                            element={<Terms />}
                        />

                        <Route
                            path="privacy"
                            element={<Privacy />}
                        />

                        <Route
                            path="shipping-policy"
                            element={<ShippingPolicy />}
                        />

                        <Route
                            path="cancellation-policy"
                            element={<CancellationPolicy />}
                        />

                        <Route
                            path="grievance-redressal"
                            element={<GrievanceRedressal />}
                        />

                        <Route
                            path="disclaimer"
                            element={<Disclaimer />}
                        />

                        <Route
                            path="seller-policy"
                            element={<SellerPolicy />}
                        />

                        <Route
                            path="return-refund-policy"
                            element={<ReturnRefundPolicy />}
                        />

                        <Route
                            path="payment-policy"
                            element={<PaymentPolicy />}
                        />

                        <Route
                            path="cookie-policy"
                            element={<CookiePolicy />}
                        />

                        <Route
                            path="intellectual-property"
                            element={<IntellectualProperty />}
                        />

                        <Route
                            path="bulk-order-terms"
                            element={<BulkOrderTerms />}
                        />

                        <Route
                            path="faqs"
                            element={<FAQs />}
                        />

                    </Route>

                    {/* ======================================
                        ADMIN DASHBOARD
                    ====================================== */}

                    <Route
                        path="admin"
                        element={<AdminLayout />}
                    >

                        {/* ADMIN HOME */}

                        <Route
                            index
                            element={<AdminHome />}
                        />

                        {/* PRODUCT MANAGEMENT */}

                        <Route
                            path="products"
                            element={<AdminProducts />}
                        />

                        <Route path="products/add" element={<AdminAddProduct />} />
                        <Route path="products/edit/:id" element={<AdminEditProduct />} />

                        {/* CATEGORY MANAGEMENT */}

                        <Route
                            path="categories"
                            element={<AdminCategories />}
                        />

                        {/* ORDER MANAGEMENT */}

                        <Route
                            path="orders"
                            element={<AdminOrders />}
                        />

                        {/* ENQUIRY MANAGEMENT */}

                        <Route
                            path="enquiries"
                            element={<AdminEnquiries />}
                        />

                    </Route>

                    {/* ======================================
                        404 PAGE
                    ====================================== */}

                    <Route
                        path="*"
                        element={<NotFound />}
                    />

                </Routes>

            </BrowserRouter>

        </AuthProvider>
    );
}

export default App;
