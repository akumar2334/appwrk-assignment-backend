require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();
const cookieParser = require("cookie-parser");

const mongoose = require("mongoose");

const PORT = process.env.PORT || 8000;

app.use(
	cors({
		origin: process.env.FRONT_END_URL || "http:/localhost:3000",
		credentials: true,
	}),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

//Health Route
app.get("/", (req, res) => {
	res.status(200).json({
		success: true,
		message: "server is running",
	});
});

app.use("/v1", require("./routes"));

//Invalid Route
app.use((req, res) => {
	res.status(404).json({
		success: false,
		message: "Invalid Route",
	});
});

// Global Error Handler
app.use((err, req, res, next) => {
	console.error(err);
	res.status(err.statusCode || 500).json({
		success: false,
		message: err.message || "Internal Server Error",
	});
});



const startServer = async () => {
	try {
		await mongoose.connect(process.env.MONGO_DB_URI);
		console.log("DB Connected");
		app.listen(PORT, () => {
			console.log(`Server is running on ${PORT}`);
		});
	} catch (error) {
		console.log("Failed to connect DB", error.message);
		process.exit(1);
	}
};

startServer();
