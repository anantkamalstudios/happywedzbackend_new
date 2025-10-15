
require('dotenv').config();
const path = require("path");
const express = require("express");
const session = require("express-session");
const passport = require("passport");
const cors = require("cors");
const bodyParser = require("body-parser");
const { initSocket } = require('./src/socket');
const http = require('http');

const sequelize = require("./src/config/database");
require("./src/config/passport");
const app = express();
// At the top of server.js, before any route definitions
app.use((req, res, next) => {
    req.url = req.url.replace(/\/{2,}/g, '/');
    next();
});

// --- Middleware ---
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(session({
    secret: process.env.SESSION_SECRET || "SECRET_KEY",
    resave: false,
    saveUninitialized: true
}));
app.use(passport.initialize());
app.use(passport.session());
// app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));
app.use("/uploads", express.static(path.join(__dirname, "public_html", "uploads")));
app.use('/uploads', express.static('public/uploads')); 
// --- Route imports ---
// const vendorRoutes = require("./src/routes/vendorRoutes");
// const vendorCrudRoutes = require("./src/routes/vendorCrudRoutes");
// const authRoutes = require("./src/routes/authRoutes");
const googleAuthRoutes = require("./src/routes/googleAuthRoutes");
const homeRoutes = require("./src/routes/home/homeRoutes");
const adminRoutes = require("./src/routes/adminRoutes"); // merged admin controller
const navbarRoutes = require("./src/routes/navbarRoutes");
const herosectionRoutes = require("./src/routes/herosectionRoutes");
const faqRoutes = require("./src/routes/faqRoutes");
const resetPasswordRoutes = require("./src/routes/resetPasswordRoutes");
const einviteRoutes = require('./src/routes/einviteRoutes');
const subVendorRoutes = require('./src/routes/subVendorRoutes');
const vendorCategoriesRoutes = require('./src/routes/vendorsCategoriesRoutes');
const VenuesCategoriesRoutes = require('./src/routes/venuesCategoriesRoutes');
const subVenueRoutes = require('./src/routes/subVenueRoutes');
const requestPricingRoutes = require('./src/routes/requestPricing');
const blogRoutes = require("./src/routes/blogRoutes");
const userRoutes = require("./src/routes/userRoutes")
// Optional dashboard routes from second code
// const dashboardRoutes = require("./src/routes/dashboardRoutes");
const notificationsRoutes = require("./src/routes/notifications");
const messagesRoutes = require("./src/routes/messages");
const quotationRoutes = require('./src/routes/quotationRoutes');
const planRoutes = require('./src/routes/plansRoutes');
const bookingRoutes = require('./src/routes/bookingsRoutes');
// const userdashboardRoutes = require("./src/routes/userdashboardRoutes");
const checklistRoutes = require('./src/routes/checklistRoutes');
const guestListRoutes = require('./src/routes/guestListRoutes');
const budgetRoutes = require("./src/routes/budgetRoutes");
const vendorRoutes = require("./src/routes/vendorRoutes");
const wishlistRoutes = require("./src/routes/wishlistRoutes");
const realweddingroutes = require("./src/routes/realweddingRoutes");
const photographyRoutes = require("./src/routes/photographyRoutes");
// const photographyCategoryRoutes = require("./src/routes/photographyCategoryRoutes");
const twosoulRoutes = require("./src/routes/twosoulRoutes");
const rbacRoutes = require("./src/routes/rbacRoutes");
const premiumPackageRoutes = require("./src/routes/premiumPackageRoutes");
// const reviewRoutes = require("./src/routes/reviewRoutes");
const userfetchRoutes =require("./src/routes/userfetchRoutes");
const vendorTypeRoutes = require("./src/routes/vendorTypeRoutes");
const vendorSubCategoryRoutes = require("./src/routes/vendorSubCategoryRoutes");
// const vendorSubCategoryDataRoutes = require("./src/routes/vendorSubCategoryDataRoutes");
const vendorSubCategoryDataRoutes = require("./src/routes/vendorSubCategoryDataRoutes");
const blogdetailsRoutes =require("./src/routes/blogdetailsRoutes");
const faqAnswerRoutes = require("./src/routes/faqAnswerRoutes");
const expenseRoutes = require("./src/routes/expenseRoutes");
const photographyTypeRoutes = require("./src/routes/photographyTypeRoutes");
const photographyCategoryRoutes = require("./src/routes/photographyCategoryRoutes");
const userVendorBudgetRoutes = require("./src/routes/userVendorBudgetRoutes");
const reviewRoutes = require("./src/routes/reviewRoutes");
const newChecklistRoutes = require("./src/routes/newChecklistRoutes");

const userCardRoutes = require("./src/routes/userCardRoutes");
const userInviteCardRoutes = require('./src/routes/userInviteCardRoutes');
const cardPurchaseRoutes = require('./src/routes/cardPurchaseRoutes');
const inboxRoutes = require("./src/routes/vendorInboxRoutes");
const venueRoutes = require("./src/routes/venueFetchRoutes");



// const vendorFilterRoutes = require("./src/routes/vendorFilterRoutes");
// const productRoutes = require("./src/routes/productRoutes");
// const productRoutes = require("./src/routes/productRoutes");
// --- Mount API routes ---
// app.use("/api/vendor", vendorRoutes);


app.use(
  session({
    secret: "your_secret_key",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 60 * 60 * 1000 }, // 1 hour
  })
);
app.use("/vendor", vendorRoutes);
// app.use("/api/vendor", vendorCrudRoutes);
// app.use('/api/auth', authRoutes);
app.use("/user", userRoutes);
app.use("/google-auth", googleAuthRoutes);

app.use("/admin", adminRoutes);

app.use("/home", homeRoutes);

app.use("/sub-vendors", subVendorRoutes);
app.use("/vendors-categories", vendorCategoriesRoutes);
app.use("/sub-Venues", subVenueRoutes);
app.use("/Venues-Categories", VenuesCategoriesRoutes);

app.use("/request-pricing", requestPricingRoutes);

app.use("/navbar", navbarRoutes);
app.use("/hero-sections", herosectionRoutes);
app.use("/faq", faqRoutes);
app.use("/reset-password", resetPasswordRoutes);
app.use("/einvites", einviteRoutes);
app.use("/blogs", blogRoutes);
app.use("/notifications", notificationsRoutes);
app.use("/messages", messagesRoutes);
app.use('/quotations', quotationRoutes);
app.use('/plans', planRoutes);
app.use('/bookings', bookingRoutes);
app.use('/checklist_new', checklistRoutes);
app.use('/guestlist', guestListRoutes);
app.use('/budgets', budgetRoutes);
app.use('/wishlist', wishlistRoutes);
app.use('/realwedding', realweddingroutes);
app.use("/photography", photographyRoutes)
app.use("/photography-categories", photographyCategoryRoutes);
app.use("/twosoul", twosoulRoutes);
app.use("/rbac", rbacRoutes);
app.use("/premium", premiumPackageRoutes);
// app.use("/reviews",reviewRoutes)
app.use("/userfetch",userfetchRoutes)
// app.use("/products", productRoutes);
app.use("/vendor-types", vendorTypeRoutes);
app.use("/vendor-subcategories", vendorSubCategoryRoutes);
app.use("/vendor-services", vendorSubCategoryDataRoutes);
app.use("/blog-deatils", blogdetailsRoutes);
app.use("/faq-answers", faqAnswerRoutes);
app.use("/expense", expenseRoutes);
app.use("/photography-types", photographyTypeRoutes);
// app.use("/photography-categories", photographyCategoryRoutes);
// app.use("/filter", vendorFilterRoutes); // Add the new filter route
app.use("/VendorBudget", userVendorBudgetRoutes);
app.use("/reviews", reviewRoutes);
app.use("/new-checklist", newChecklistRoutes);

// app.use("/api/einvites", userCardRoutes);
// app.use("/api/einvites/user-invite-cards", userInviteCardRoutes);
// app.use("/api/einvites", cardPurchaseRoutes);
app.use("/api/einvites", userCardRoutes);
app.use("/api/einvites/user-invite-cards", userInviteCardRoutes);
app.use("/api/einvites/card-purchases", cardPurchaseRoutes);
app.use("/inbox", inboxRoutes);
app.use("/venues", venueRoutes);
app.get("/health", (req, res) => res.json({ ok: true }));
app.get("/", (_req, res) => res.send("HappyWedz API"));
const server = http.createServer(app);
const io = require('socket.io')(server, { cors: { origin: '*' } });


initSocket(io);

sequelize.authenticate()
    .then(() => console.log("✅ Database connected"))
    .catch(err => console.error("❌ DB Connection error:", err));

sequelize.sync()
    .then(() => console.log("✅ Models synchronized"))
    .catch(err => console.error("❌ Model sync error:", err));

// --- Start server ---
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));



// require("dotenv").config();
// const path = require("path");
// const express = require("express");
// const session = require("express-session");
// const passport = require("passport");
// const cors = require("cors");
// const bodyParser = require("body-parser");
// const { initSocket } = require("./src/socket");
// const http = require("http");

// const sequelize = require("./src/config/database");
// require("./src/config/passport");

// const app = express();

// // Fix duplicate slashes in URL
// app.use((req, res, next) => {
//   req.url = req.url.replace(/\/{2,}/g, "/");
//   next();
// });

// // --- Middleware ---
// app.use(cors());
// app.use(express.json({ limit: "10mb" }));
// app.use(express.urlencoded({ extended: true }));
// app.use(bodyParser.urlencoded({ extended: true }));
// app.use(
//   session({
//     secret: process.env.SESSION_SECRET || "SECRET_KEY",
//     resave: false,
//     saveUninitialized: true,
//   })
// );
// app.use(passport.initialize());
// app.use(passport.session());
// app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// // --- Routes ---
// const googleAuthRoutes = require("./src/routes/googleAuthRoutes");
// const homeRoutes = require("./src/routes/home/homeRoutes");
// const adminRoutes = require("./src/routes/admin");
// const navbarRoutes = require("./src/routes/navbarRoutes");
// const herosectionRoutes = require("./src/routes/herosectionRoutes");
// const faqRoutes = require("./src/routes/faqRoutes");
// const resetPasswordRoutes = require("./src/routes/resetPasswordRoutes");
// const einviteRoutes = require("./src/routes/einviteRoutes");
// const subVendorRoutes = require("./src/routes/subVendorRoutes");
// const vendorCategoriesRoutes = require("./src/routes/vendorsCategoriesRoutes");
// const VenuesCategoriesRoutes = require("./src/routes/venuesCategoriesRoutes");
// const subVenueRoutes = require("./src/routes/subVenueRoutes");
// const requestPricingRoutes = require("./src/routes/requestPricing");
// const blogRoutes = require("./src/routes/blogRoutes");
// const userRoutes = require("./src/routes/userRoutes");
// const notificationsRoutes = require("./src/routes/notifications");
// const messagesRoutes = require("./src/routes/messages");
// const quotationRoutes = require("./src/routes/quotationRoutes");
// const planRoutes = require("./src/routes/plansRoutes");
// const bookingRoutes = require("./src/routes/bookingsRoutes");
// const userdashboardRoutes = require("./src/routes/userdashboardRoutes");
// const checklistRoutes = require("./src/routes/checklistRoutes");
// const guestListRoutes = require("./src/routes/guestListRoutes");
// const budgetRoutes = require("./src/models/budget");
// const vendorRoutes = require("./src/routes/vendorRoutes");
// const wishlistRoutes = require("./src/routes/wishlistRoutes");
// const realweddingroutes = require("./src/routes/realweddingRoutes");
// const photographyRoutes = require("./src/routes/photographyRoutes");
// const photographyCategoryRoutes = require("./src/routes/photographyCategoryRoutes");
// const twosoulRoutes = require("./src/routes/twosoulRoutes");
// const rbacRoutes = require("./src/routes/rbacRoutes");
// const premiumPackageRoutes = require("./src/routes/premiumPackageRoutes");
// // const reviewRoutes = require("./src/routes/reviewRoutes");
// const reviewRoutes = require('./src/routes/reviewRoutes');

// const productRoutes = require("./src/routes/productRoutes");

// // --- Mount routes ---
// app.use("/vendor", vendorRoutes);
// app.use("/user", userRoutes);
// app.use("/google-auth", googleAuthRoutes);
// app.use("/api/admin", adminRoutes); // ✅ fixed slash
// app.use("/home", homeRoutes);
// app.use("/sub-vendors", subVendorRoutes);
// app.use("/vendors-categories", vendorCategoriesRoutes);
// app.use("/sub-Venues", subVenueRoutes);
// app.use("/Venues-Categories", VenuesCategoriesRoutes);
// app.use("/request-pricing", requestPricingRoutes);
// app.use("/navbar", navbarRoutes);
// app.use("/hero-sections", herosectionRoutes);
// app.use("/faq", faqRoutes);
// app.use("/reset-password", resetPasswordRoutes);
// app.use("/einvites", einviteRoutes);
// app.use("/blogs", blogRoutes);
// app.use("/notifications", notificationsRoutes);
// app.use("/messages", messagesRoutes);
// app.use("/quotations", quotationRoutes);
// app.use("/plans", planRoutes);
// app.use("/bookings", bookingRoutes);
// app.use("", userdashboardRoutes);
// app.use("/checklist", checklistRoutes);
// app.use("/guest-list", guestListRoutes);
// app.use("/budgets", budgetRoutes);
// app.use("/wishlist", wishlistRoutes);
// app.use("/realwedding", realweddingroutes);
// app.use("/photography", photographyRoutes);
// app.use("/photography-categories", photographyCategoryRoutes);
// app.use("/twosoul", twosoulRoutes);
// app.use("/rbac", rbacRoutes);
// app.use("/premium", premiumPackageRoutes);
// app.use("/reviews", reviewRoutes);
// app.use("/products", productRoutes); // ✅ products CRUD

// // --- Health check ---
// app.get("/health", (req, res) => res.json({ ok: true }));
// app.get("/", (_req, res) => res.send("HappyWedz API"));

// // --- Server + DB ---
// const server = http.createServer(app);
// const io = require("socket.io")(server, { cors: { origin: "*" } });
// initSocket(io);

// sequelize
//   .authenticate()
//   .then(() => console.log("✅ Database connected"))
//   .catch((err) => console.error("❌ DB Connection error:", err));

// sequelize
//   .sync()
//   .then(() => console.log("✅ Models synchronized"))
//   .catch((err) => console.error("❌ Model sync error:", err));

// const PORT = process.env.PORT || 4000;
// server.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
