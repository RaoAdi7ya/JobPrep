const mongoose = require("mongoose");
let pending;
module.exports = async function connectToDB() {
  if (mongoose.connection.readyState === 1) return;
  if (!pending) {
    pending = mongoose.connect(process.env.MONGO_URI, {
      maxPoolSize: 5, serverSelectionTimeoutMS: 8000
    }).finally(() => { pending = null; });
  }
  await pending;
};
