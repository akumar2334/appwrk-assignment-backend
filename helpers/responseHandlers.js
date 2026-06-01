exports.errorHandler = (res, status = 500, message = "") => {
	return res.status(status).json({
		success: false,
		message,
	});
};

exports.successHandlers = (res, status = 200, message = "", data = {}) => {
	return res.status(status).json({
		success: true,
		message,
		...data,
	});
};
