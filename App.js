const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');

const routing = require('./routing'); // your combined routes

const app = express();

app.use(cors());
app.use(express.json());

// Multer storage config - example storing files in 'uploads/' folder
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // make sure this folder exists or create it
  },
  filename: function (req, file, cb) {
    // save file with original name or use custom naming here
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

// Connect MongoDB
mongoose.connect('mongodb://localhost:27017/myapp', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error(err));

// You can create a route here or inside your routing file that uses `upload` middleware,
// for example a POST route to upload files:
// Example (if you want to test here):
// app.post('/upload', upload.single('file'), (req, res) => {
//   res.json({ message: 'File uploaded successfully', file: req.file });
// });

// Use your combined routes file with a prefix, e.g. /api/auth
app.use('/', routing);  // your routes will handle upload middleware as needed

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
