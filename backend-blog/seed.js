
const mongoose = require("mongoose");

const posts = require("./data/db.posts.json");
const categories = require("./data/db.category.json");

const { PostModel } = require("./app/models/post");
const { CategoryModel } = require("./app/models/category");
const Application = require("./app/server");

(async () => {
  try {
    // Connect to MongoDB
    new Application();

    // Wait for MongoDB connection
    await mongoose.connection.asPromise();

    // Update posts without changing their IDs
    const postResult = await PostModel.bulkWrite(
      posts.map(({ _id, ...post }) => ({
        updateOne: {
          filter: { _id },
          update: { $set: post },
          upsert: false,
        },
      }))
    );

    // Update categories without changing their IDs
    const categoryResult = await CategoryModel.bulkWrite(
      categories.map(({ _id, ...category }) => ({
        updateOne: {
          filter: { _id },
          update: { $set: category },
          upsert: false,
        },
      }))
    );

    console.log("DATA UPDATED SUCCESSFULLY.");

    console.log("Posts:", {
      matched: postResult.matchedCount,
      modified: postResult.modifiedCount,
    });

    console.log("Categories:", {
      matched: categoryResult.matchedCount,
      modified: categoryResult.modifiedCount,
    });

    console.log("English data has been synchronized.");

    process.exit(0);
  } catch (err) {
    console.error("DATA UPDATE FAILED:", err);
    process.exit(1);
  }
})();
