// const express = require("express");
// const router = express.Router();

// const upload = require("../middleware/uploadMiddleware");

// const { 
//   addProduct, 
//   getProducts, 
//   updateProduct 
// } = require("../controllers/productController");

// router.get("/", getProducts);

// // router.post("/add", upload.single("image"), addProduct);

// const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

// router.post("/add", verifyToken, isAdmin, addProduct);



// router.put("/update/:id", upload.single("image"), updateProduct);

// module.exports = router;


const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");

const { 
  addProduct, 
  getProducts, 
  updateProduct 
} = require("../controllers/productController");

const { verifyToken, isAdmin } = require("../middleware/authMiddleware");


const { deleteProduct } = require("../controllers/productController");
// ✅ Get products
router.get("/", getProducts);

// ✅ Add product (ADMIN + IMAGE UPLOAD)
router.post(
  "/add",
  verifyToken,
  isAdmin,
  upload.single("image"),
addProduct
);

// ✅ Update product
router.put(
  "/update/:id",
  verifyToken,
  isAdmin,
  upload.single("image"),
  updateProduct
);

router.delete(
  "/delete/:id",
  verifyToken,
  isAdmin,
  deleteProduct
);


module.exports = router;