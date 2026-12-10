import { Router } from "express";

const router = Router();

/* 
  method => POST
  router => /api/products/create 
  access => seller only
  req.body => {
    "title": "Premium Oversized Cotton T-Shirt",
    "description": "Premium quality oversized cotton t-shirt with a comfortable fit. Perfect for everyday casual wear.",
    "images": ["https://example.com/product-1.jpg", "https://example.com/product-2.jpg"],
    "category": "675a12345678901234567890",
    "price": {"amount": 999, "currency": "INR"},
    "variants": [{"color": "Black", "sizes": [{"size": "S", "stock": 10}, {"size": "M", "stock": 20}, {"size": "L", "stock": 15}], "images": ["https://example.com/black-front.jpg", "https://example.com/black-back.jpg"]}, {"color": "White","sizes": [{"size": "S", "stock": 5}, {"size": "M", "stock": 12}], "images": ["https://example.com/white-front.jpg", "https://example.com/white-back.jpg"]}],
    "material": "100% Cotton",
    "gender": "men",
    "isFeatured": true
  }
*/
router.post("/create",);


export default router

