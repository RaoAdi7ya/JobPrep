require("dotenv").config({ path: require("path").join(__dirname, ".env") });
const app = require("./src/app");
if (require.main === module) app.listen(process.env.PORT || 3000);
module.exports = app;
