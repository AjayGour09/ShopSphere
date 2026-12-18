
import fs from "fs/promises";
import { fileURLToPath } from "url";
import Product from "../models/Product.js";

const filePath = fileURLToPath(
  new URL("../data/products.json", import.meta.url)
);

export const importProducts = async (req, res) => {
  try {
    const batch = Number(req.body.batch || 1);
    const batchSize = Number(req.body.batchSize || 500);

    if (
      !Number.isInteger(batch) ||
      batch < 1 ||
      !Number.isInteger(batchSize) ||
      batchSize < 1 ||
      batchSize > 500
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid batch or batch size. Maximum batch size is 500.",
      });
    }

    // Read generated JSON file
    const fileData = await fs.readFile(filePath, "utf-8");
    const products = JSON.parse(fileData);

    if (!Array.isArray(products) || products.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Products JSON file is empty or invalid.",
      });
    }

    // Validate products
    const invalidProducts = products.filter(
      (product) =>
        !product.name ||
        !product.sku ||
        !product.category ||
        !product.image ||
        !Number.isFinite(Number(product.price))
    );

    if (invalidProducts.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Some products have missing or invalid fields.",
        invalidCount: invalidProducts.length,
      });
    }

    // Calculate batch position
    const startIndex = (batch - 1) * batchSize;
    const batchProducts = products.slice(
      startIndex,
      startIndex + batchSize
    );

    if (batchProducts.length === 0) {
      return res.status(400).json({
        success: false,
        message: "This batch does not contain any products.",
        totalBatches: Math.ceil(products.length / batchSize),
      });
    }

    // Prevent duplicate SKU inside the same batch
    const skuSet = new Set();

    for (const product of batchProducts) {
      if (skuSet.has(product.sku)) {
        return res.status(400).json({
          success: false,
          message: `Duplicate SKU found: ${product.sku}`,
        });
      }

      skuSet.add(product.sku);
    }

    // Bulk upsert
    const operations = batchProducts.map((product) => ({
      updateOne: {
        filter: { sku: product.sku },
        update: {
          $setOnInsert: product,
        },
        upsert: true,
      },
    }));

    const result = await Product.bulkWrite(operations, {
      ordered: false,
    });

    return res.status(200).json({
      success: true,
      message: "Product batch imported successfully.",
      batch,
      batchSize,
      totalInFile: products.length,
      processedInBatch: batchProducts.length,
      inserted: result.upsertedCount,
      alreadyExisted:
        batchProducts.length - result.upsertedCount,
      totalBatches: Math.ceil(products.length / batchSize),
      nextBatch:
        batch < Math.ceil(products.length / batchSize)
          ? batch + 1
          : null,
    });
  } catch (error) {
    console.error("Product Import Error:", error);

    return res.status(500).json({
      success: false,
      message: "Product import failed.",
      error: error.message,
    });
  }
};
