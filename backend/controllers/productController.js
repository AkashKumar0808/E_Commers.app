import { v2 as cloudinary } from "cloudinary";
import productModel from "../models/productModel.js";

// Function for add product
const addProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      subCategory,
      sizes,
      bestSeller,
    } = req.body;

    const image1 = req.files.image1 && req.files.image1[0];
    const image2 = req.files.image2 && req.files.image2[0];
    const image3 = req.files.image3 && req.files.image3[0];
    const image4 = req.files.image4 && req.files.image4[0];

    const images = [image1, image2, image3, image4].filter(
      (item) => item !== undefined,
    );
    //     console.log(cloudinary.config())
    //     console.log(req.files);
    // console.log(images);

    let imagesUrl = await Promise.all(
      images.map(async (item) => {
        console.log(item.path);
        // let result;
        try {
          const result = await cloudinary.uploader.upload(item.path);

          console.log(result);

          return result.secure_url;
        } catch (err) {
          console.dir("error in productController addProduct", err, {
            depth: null,
          });

          if (err.request) {
            console.log("Request:", err.request);
          }

          if (err.response) {
            console.log("Response:", err.response);
          }

          throw err;
        }
      }),
    );
    console.log("request.body", req.body);
    console.log("sizes =", sizes);
    const productData = {
      name,
      description,
      category,
      price: Number(price),
      subCategory,
      bestSeller: bestSeller === "true" ? true : false,
      sizes: JSON.parse(sizes),
      image: imagesUrl,
      date: Date.now(),
    };

    console.log(productData);

    const product = new productModel(productData);
    await product.save();

    res.json({ success: true, message: "Product Added" });
  } catch (error) {
    console.log("error in addProduct in productController ", error);

    res.json({ success: false, message: error.message });
  }
};

// Funcetion for list product
const listProducts = async (req, res) => {
  try {
    const products = await productModel.find({});
    res.json({ success: true, products });
  } catch (error) {
    console.log("error in listProduct in productController ", error);

    res.json({ success: false, message: error.message });
  }
};

// Funcetion for remove product
const removeProduct = async (req, res) => {
  try {
    await productModel.findByIdAndDelete(req.body.id);
    res.json({ success: true, message: "Product Remoced" });
  } catch (error) {
    console.log("error in removeProduct in productController ", error);

    res.json({ success: false, message: error.message });
  }
};

// Funcetion for single product info
const singleProduct = async (req, res) => {
  try {
    const { productId } = req.body;
    const product = await productModel.findById(productId);
    res.json({ success: true, product });
  } catch (error) {
    console.log("error in singleProduct in productController ", error);

    res.json({ success: false, message: error.message });
  }
};

export { listProducts, addProduct, removeProduct, singleProduct };
