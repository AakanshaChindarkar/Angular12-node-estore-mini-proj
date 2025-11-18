const express = require("express");
const router = express.Router();
const multer = require("multer");
// const upload = multer({ dest: "uploads/" });
const productController = require("../controllers/productController");

const upload = multer();
router.post("/", productController.createProduct);
router.get("/", productController.getProducts);
router.get("/:id", productController.getProductById);
router.put("/:id", productController.updateProduct);
router.delete("/:id", productController.deleteProduct);
router.post("/bulkCreate", productController.bulkCreateProducts);
router.post("/bulk", upload.single("file"), productController.bulkUpload);
router.post(
  "/bulk-file",
  upload.single("file"),
  productController.bulkUploadProducts
);

router.get("/report", productController.downloadReport);

module.exports = router;
