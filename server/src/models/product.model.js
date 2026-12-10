import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        minlength: [10, "Title must be minimum 10 characters long"],
        maxlength: [100, "Title cannot be more than 100 characters long"],
    },

    description: {
        type: String,
        required: true,
        trim: true,
        minlength: [20, "Description must be minimum 20 characters long"],
        maxlength: [500, "Description cannot be more than 500 characters"],
    },

    images: {
        type: [
            {
                type: String,
                trim: true,
            }
        ],
        validate: [
            {
                validator: images => images.length >= 1,
                message: "At least one product image is required",
            },
            {
                validator: images => images.length <= 5,
                message: "A product can have at most 5 images",
            }
        ],
        required: true,
    },

    price: {
        amount: {
            type: Number,
            required: true,
            min: [0, "Price cannot be negative"],
        },
        currency: {
            type: String,
            enum: ["INR", "USD"],
            default: "INR",
        }
    },

    variants: [
        {
            color: {
                type: String,
                required: true,
                trim: true,
            },
            sizes: [
                {
                    size: {
                        type: String,
                        required: true,
                        enum: ["XS", "S", "M", "L", "XL", "XXL"],
                    },
                    stock: {
                        type: Number,
                        min: [0, "Stock cannot be negative"],
                        default: 0,
                    }
                }
            ],
            images: [
                {
                    type: String,
                    trim: true,
                }
            ],
        }
    ],

    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true,
    },

    material: {
        type: String,
        trim: true,
    },

    gender: {
        type: String,
        enum: ["men", "women", "unisex"],
        required: true,
    },

    isFeatured: {
        type: Boolean,
        default: false,
    },

    isActive: {
        type: Boolean,
        default: true,
    },

    seller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    }
},{ timestamps: true });

// Prevent duplicate colors
productSchema.path("variants").validate(function (variants) {
    const colors = variants.map(variant =>
        variant.color.toLowerCase()
    );

    return colors.length === new Set(colors).size;
}, "Duplicate colors are not allowed");

// Prevent duplicate sizes within the same color
productSchema.path("variants").validate(function (variants) {
    return variants.every(variant => {
        const sizes = variant.sizes.map(item => item.size);

        return sizes.length === new Set(sizes).size;
    });
}, "Duplicate sizes are not allowed within a color");

const ProductModel = mongoose.model("Product", productSchema);

export default ProductModel;
