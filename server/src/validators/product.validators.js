import { body } from "express-validator";
import mongoose from "mongoose";

export const createProductValidator = [
    body("title")
        .exists().withMessage("Title is required").bail()
        .isString().withMessage("Title must be a string").bail()
        .trim()
        .notEmpty()
        .isLength({ min: 10, max: 100 }).withMessage("Title must be between 10 - 100 characters long"),

    body("description")
        .exists().withMessage("Description is required").bail()
        .isString().withMessage("Description must be  string").bail()
        .trim()
        .notEmpty()
        .isLength({ min: 20, max: 500 }).withMessage("Description must be between 20 and 500 characters"),

    body("price.amount")
        .exists().withMessage("Price amount is required").bail()
        .isFloat({ min: 0 }).withMessage("price must be a non-negative number").toFloat(),

    body("price.currency")
        .optional()
        .isIn(["INR", "USD"]).withMessage("Currency must be INR or USD"),

    body("variants")
        .isArray({ min: 1 }).withMessage("At least one product variant is required"),

    body("variants.*.color")
        .trim()
        .notEmpty().withMessage("Variant color is required"),

    body("variants.*.sizes")
        .isArray({ min: 1 }).withMessage("Each variant must have at least one size").bail(),

    body("variants.*.sizes.*.size")
        .exists().withMessage("Size si required").bail()
        .isIn(["XS", "S", "M", "L", "XL", "XXL"]).withMessage("Invalid product size"),

    body("variants.*.sizes.*.stock")
        .optional()
        .isInt({ min: 0 }).withMessage("Stock must be non negative number").toInt(),

    body("category")
        .exists().withMessage("Category is required").bail()
        .custom(value => mongoose.isValidObjectId(value)).withMessage("Invalid category ID"),

    body("material")
        .optional()
        .trim()
        .isLength({ max: 100 }).withMessage("Material cannot exceed 100 characters"),

    body("gender")
        .exists().withMessage("Gender is required").bail()
        .isIn(["men", "women", "unisex"]).withMessage("Invalid gender"),

    body("isFeatured")
        .optional()
        .isBoolean().withMessage("isFeatured must be a boolean")
        .toBoolean(),


    body("variants").custom(variants => {

        if (!Array.isArray(variants)) return true;

        const colors = variants.map(variant =>
            variant.color?.trim().toLowerCase()
        );

        if (colors.some(color => !color)) return true;

        if (colors.length !== new Set(colors).size) {
            throw new Error("Duplicate colors are not allowed");
        }

        return true;
    }),

    // Duplicate sizes
    body("variants").custom(variants => {

        if (!Array.isArray(variants)) return true;

        return variants.every(variant => {

            if (!Array.isArray(variant.sizes)) return true;

            const sizes = variant.sizes.map(item => item.size);

            if (sizes.length !== new Set(sizes).size) {
                throw new Error(
                    "Duplicate sizes are not allowed within a color"
                );
            }

            return true;
        });
    }),
];

