import { body } from "express-validator";


export const registerValidator = [
    body("name")
        .exists().withMessage("Name is required!").bail()
        .isString().withMessage("Name must be a string").bail()
        .trim()
        .isLength({ min: 2, max: 50 }).withMessage("Name must be between 2 - 50 characters!"),

    body("email")
        .exists().withMessage("Email is required!").bail()
        .isString().withMessage("Email must be string").bail()
        .trim()
        .normalizeEmail()
        .isEmail().withMessage("Please enter a valid email"),

    body("phone")
        .exists().withMessage("Phone is required!").bail()
        .isString().withMessage("Phone must be a string").bail()
        .trim()
        .isMobilePhone("en-IN").withMessage("Please enter a valid phone"),

    body("password")
        .exists().withMessage("Password is required").bail()
        .isString().withMessage("Password must be string").bail()
        .isLength({ min: 6, max: 128 }).withMessage("Password must be between 6 to 128 characters."),
]