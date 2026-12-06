const { Types } = require("mongoose");

/**
 * Express middleware that validates the `:id` route parameter as a MongoDB
 * ObjectId, redirecting to the admin page when it is malformed.
 *
 * @param {object} req Express request object.
 * @param {object} res Express response object.
 * @param {Function} next Express next function.
 * @returns {void}
 */
module.exports = (req, res, next) => {
  const { id } = req.params;
  if (!Types.ObjectId.isValid(id)) {
    return res.redirect("/admin");
  }
  next();
};
