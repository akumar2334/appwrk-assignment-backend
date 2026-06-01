const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
	{
		type: {
			type: String,
			enum: ["credit", "debit"],
			required: true,
		},
		description: {
			type: String,
			default: "",
		},
		amount: {
			type: Number,
			min: 1,
			required: true,
		},
		balanceAfterTransaction: {
			type: Number,
			required: true,
		},
	},
	{
		timestamps: true,
	},
);

module.exports = mongoose.model("Transaction", transactionSchema);
