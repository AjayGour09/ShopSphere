
import "dotenv/config";
import fs from "fs/promises";
import { fileURLToPath } from "url";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import Product from "../models/Product.js";

const filePath = fileURLToPath(
  new URL("../data/products.json", import.meta.url)
);

const BATCH_SIZE = 500;

const importAllProducts = async () => {
  try {
    console.log("Connecting to MongoDB...");

    await connectDB();

    const fileData = await fs.readFile(filePath, "utf-8");
    const products = JSON.parse(fileData);

    if (!Array.isArray(products) || products.length === 0) {
      throw new Error("Products JSON file is empty or invalid.");
    }

    console.log(`Total products found: ${products.length}`);

    let totalInserted = 0;
    let totalExisting = 0;

    for (let i = 0; i < products.length; i += BATCH_SIZE) {
      const batch = products.slice(i, i + BATCH_SIZE);

      const operations = batch.map((product) => ({
        updateOne: {
          filter: { sku: product.sku },
          update: { $setOnInsert: product },
          upsert: true,
        },
      }));

      const result = await Product.bulkWrite(operations, {
        ordered: false,
      });

      totalInserted += result.upsertedCount;
      totalExisting += batch.length - result.upsertedCount;

      console.log(
        `Processed ${Math.min(i + BATCH_SIZE, products.length)} / ${products.length}`
      );
    }

    console.log("\nProduct Import Completed!");
    console.log("New products inserted:", totalInserted);
    console.log("Already existing:", totalExisting);
    console.log("Total processed:", totalInserted + totalExisting);
  } catch (error) {
    console.error("Import Error:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB connection closed.");
  }
};

importAllProducts();
