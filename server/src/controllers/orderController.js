
import mongoose from "mongoose";
import Order from "../models/Order.js";
import Product from "../models/Product.js";

// Demo size-based extra pricing
const sizeExtraPrices = {
  S: 0,
  M: 50,
  L: 100,
  XL: 150,
  XXL: 200,
};

// Create Order
export const createOrder = async (req, res) => {
  let session;

  try {
    const {
      orderItems,
      shippingAddress,
      paymentMethod = "COD",
    } = req.body;

    // Validate order items
    if (!Array.isArray(orderItems) || orderItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Your cart is empty.",
      });
    }

    // Validate shipping address
    if (
      !shippingAddress ||
      !shippingAddress.name ||
      !shippingAddress.phone ||
      !shippingAddress.address ||
      !shippingAddress.city ||
      !shippingAddress.pincode
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide complete shipping details.",
      });
    }

    // Validate phone and pincode
    if (!/^[0-9]{10}$/.test(String(shippingAddress.phone))) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid 10-digit phone number.",
      });
    }

    if (!/^[0-9]{6}$/.test(String(shippingAddress.pincode))) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid 6-digit pincode.",
      });
    }

    // Only COD payment for now
    if (paymentMethod !== "COD") {
      return res.status(400).json({
        success: false,
        message: "Only Cash on Delivery is available.",
      });
    }

    // Validate product IDs and quantities
    for (const item of orderItems) {
      if (
        !item.productId ||
        !mongoose.Types.ObjectId.isValid(item.productId)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid product ID.",
        });
      }

      const quantity = Number(item.quantity);

      if (!Number.isInteger(quantity) || quantity <= 0) {
        return res.status(400).json({
          success: false,
          message: "Invalid product quantity.",
        });
      }
    }

    // Start MongoDB transaction
    session = await mongoose.startSession();

    let createdOrder;

    await session.withTransaction(async () => {
      const validItems = [];
      let totalAmount = 0;

      for (const item of orderItems) {
        const quantity = Number(item.quantity);

        const size = String(item.size || "").trim();
        const color = String(item.color || "").trim();

        // Find product in database
        const product = await Product.findOne({
          _id: item.productId,
          isActive: true,
        }).session(session);

        if (!product) {
          throw new Error("Product not found or unavailable.");
        }

        // Validate selected size against this product's sizes
        const availableSizes = Array.isArray(product.sizes)
          ? product.sizes
          : [];

        if (size && availableSizes.length > 0) {
          const sizeExists = availableSizes.some(
            (availableSize) =>
              String(availableSize).trim().toUpperCase() ===
              size.toUpperCase()
          );

          if (!sizeExists) {
            throw new Error(
              `${product.name}: selected size is unavailable.`
            );
          }
        }

        // Validate selected color against this product's colors
        const availableColors = Array.isArray(product.colors)
          ? product.colors
          : [];

        if (color && availableColors.length > 0) {
          const colorExists = availableColors.some(
            (availableColor) =>
              String(availableColor).trim().toLowerCase() ===
              color.toLowerCase()
          );

          if (!colorExists) {
            throw new Error(
              `${product.name}: selected color is unavailable.`
            );
          }
        }

        // Reduce stock safely
        const updatedProduct = await Product.findOneAndUpdate(
          {
            _id: product._id,
            isActive: true,
            stock: { $gte: quantity },
          },
          {
            $inc: { stock: -quantity },
          },
          {
            new: true,
            session,
          }
        );

        if (!updatedProduct) {
          throw new Error(
            `${product.name}: insufficient stock available.`
          );
        }

        // Calculate extra price based on clothing size
        const normalizedSize = size.toUpperCase();

        const extraPrice =
          sizeExtraPrices[normalizedSize] ?? 0;

        // Always calculate price from database
        const finalPrice = Number(product.price) + extraPrice;

        if (!Number.isFinite(finalPrice) || finalPrice < 0) {
          throw new Error(
            `${product.name}: invalid product price.`
          );
        }

        validItems.push({
          productId: String(product._id),
          name: product.name,
          price: finalPrice,
          quantity,
          size,
          color,
          image: product.image || "",
        });

        totalAmount += finalPrice * quantity;
      }

      // Create order
      const orders = await Order.create(
        [
          {
            user: req.user._id,
            orderItems: validItems,
            shippingAddress: {
              name: shippingAddress.name.trim(),
              phone: String(shippingAddress.phone).trim(),
              address: shippingAddress.address.trim(),
              city: shippingAddress.city.trim(),
              pincode: String(shippingAddress.pincode).trim(),
            },
            totalAmount,
            paymentMethod: "COD",
            paymentStatus: "Pending",
            orderStatus: "Processing",
          },
        ],
        { session }
      );

      createdOrder = orders[0];
    });

    return res.status(201).json({
      success: true,
      message: "Order placed successfully.",
      data: createdOrder,
    });
  } catch (error) {
    console.error("Create Order Error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Unable to place order.",
    });
  } finally {
    if (session) {
      await session.endSession();
    }
  }
};

// Get logged-in user's orders
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    console.error("Get My Orders Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch your orders.",
    });
  }
};

// Get single order
export const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID.",
      });
    }

    const order = await Order.findOne({
      _id: id,
      user: req.user._id,
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    console.error("Get Order Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch order.",
    });
  }
};

// Cancel order
export const cancelOrder = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID.",
      });
    }

    const order = await Order.findOne({
      _id: id,
      user: req.user._id,
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    if (order.orderStatus !== "Processing") {
      return res.status(400).json({
        success: false,
        message: "This order cannot be cancelled.",
      });
    }

    order.orderStatus = "Cancelled";
    await order.save();

    return res.status(200).json({
      success: true,
      message: "Order cancelled successfully.",
      data: order,
    });
  } catch (error) {
    console.error("Cancel Order Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to cancel order.",
    });
  }
};
