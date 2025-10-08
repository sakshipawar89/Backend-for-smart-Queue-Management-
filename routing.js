const express = require('express');
const router = express.Router();
const multer = require('multer');

const {
  createClinic,
  getClinicForm,
} = require('./Controller/ClinicController');

const {
  createOffice,
  getOfficeForm,
} = require('./Controller/OfficeController');

const {
  createRestaurant,
  getRestaurantForm,
} = require('./Controller/RestaurantController');

const {
  registerCustomer,
  loginCustomer,
} = require('./Controller/CustomerRegisterController');

const {
  registerAdmin,
  loginAdmin,
} = require('./Controller/AdminRegisterController');

const tokenController = require('./Controller/TokenController');

const auth = require('./Authmiddleware/authmiddleware');

// Middleware: Admin-only check
function adminOnly(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied - Admins only' });
  }
  next();
}

// Multer: File upload setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// =====================
// Admin Routes
// =====================
router.post('/admin/register', registerAdmin);
router.post('/admin/login', loginAdmin);

// Protected Admin Resource Creation
router.post('/clinic/register', auth, adminOnly, upload.single('file'), createClinic);
router.post('/office/register', auth, adminOnly, upload.single('file'), createOffice);
router.post('/restaurant/register', auth, adminOnly, upload.single('file'), createRestaurant);

// =====================
// Customer Routes
// =====================
router.post('/customer/register', registerCustomer);
router.post('/customer/login', loginCustomer);

// =====================
// Token Routes
// =====================
router.get('/places/:type', tokenController.getPlaces);
router.post('/generate-token', auth, tokenController.generateToken);

module.exports = router;
