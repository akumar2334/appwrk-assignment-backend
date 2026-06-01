const { TRANSACTIONS_TYPE } = require("../constant");
const {
	errorHandler,
	successHandlers,
} = require("../helpers/responseHandlers");
const Transaction = require("../modal/transactionModal");
const Wallet = require("../modal/walletModal");

exports.getAllTransactions = async (req, res) => {
	try {
		const page = Number(req.query.page) || 1;
		const limit = Number(req.query.limit) || 10;
		const skip = (page - 1) * limit;

		const [data, total] = await Promise.all([
			Transaction.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
			Transaction.countDocuments(),
		]);

		return successHandlers(res, 200, "Fetched Successfully", {
			transactions: data,
			pagination: {
				total,
				page,
				limit,
				totalPage: Math.ceil(total / limit),
			},
		});

		// login
	} catch (error) {
		console.error(error);
		return errorHandler(res, 500, "Something went wrong");
	}
};

exports.createTransaction = async (req, res) => {
	try {
		const { type, amount, description } = req.body || {};
		if (!amount) {
			return errorHandler(res, 400, "Please enter amount");
		}
		if (!type) {
			return errorHandler(res, 400, "Please select transaction type");
		}
		if (!TRANSACTIONS_TYPE.includes(type)) {
			return errorHandler(res, 400, "Please select valid type");
		}

		const lastTransaction = await Transaction.findOne().sort({ createdAt: -1 });

		const currentBalance = lastTransaction?.balanceAfterTransaction || 0;

		let balanceAfterTransaction;

		if (type === "credit") {
			balanceAfterTransaction = currentBalance + Number(amount);
		} else {
			if (currentBalance < Number(amount)) {
				return errorHandler(res, 400, "Insufficient Balance");
			}
			balanceAfterTransaction = currentBalance - Number(amount);
		}

		const transaction = await Transaction.create({
			type,
			description,
			amount,
			balanceAfterTransaction,
		});

		return successHandlers(
			res,
			201,
			"Transaction Created Successfully",
			transaction,
		);
	} catch (error) {
		console.error(error);
		return errorHandler(res, 500, "Something went wrong");
	}
};
