const express = require("express");
const Product = require("../models/Product");
const {
  verifyToken,
  verifyTokenAndAuthorization,
  verifyTokenAndAdmin,
} = require("./verifyToken");

const router = express.Router(); // define router object here

//ADD product
router.post('/add', verifyTokenAndAdmin, async (req, res) => {
  try {
      const productDetail = req.body;
      const data = await Product.create(productDetail);
      res.status(201).send(data);
  } catch (err) {
      res.status(500).send(err);
      console.log(err)
  }
});


//GET PRODUCT
router.get('/get', (req, res) => {
    Product.find()
      .then((data) => {
        res.status(200).send(data);
      })
      .catch((err) => {
        res.status(500).send(err);
        console.log(err);
      });
});

//UPDATE
router.put("/:id", verifyTokenAndAdmin, async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      {
        $set: req.body,
      },
      { new: true }
    );
    res.status(200).json(updatedProduct);
  } catch (err) {
    res.status(500).json(err);
  }
});

//DELETE

router.delete("/:id", verifyTokenAndAdmin, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.status(200).json("Product has been Deleted..");
  } catch (err) {
    res.status(500).json(err);
  }
});

//GET Product
router.get("/find/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
   

    res.status(200).json({ product });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
