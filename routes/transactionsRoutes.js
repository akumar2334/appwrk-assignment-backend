const { getAllTransactions, createTransaction } = require("../controller/transactionController");

const express = require("express");
const router = express.Router();

router.get("/", getAllTransactions);
router.post("/", createTransaction);

module.exports = router;
