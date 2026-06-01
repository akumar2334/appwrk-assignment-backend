const express = require("express");
const router = express.Router();

router.use("/transactions", require("./transactionsRoutes"));

module.exports = router;
