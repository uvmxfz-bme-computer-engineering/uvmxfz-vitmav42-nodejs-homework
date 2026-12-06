/**
 * Express middleware to handle admin logout by clearing the session variable and redirecting to the login page.
 *
 * @param {object} objects Shared models or services used for authorization.
 * @returns {Function} Express middleware function that handles admin logout.
 */
module.exports = (objects) => {
  return async (req, res, next) => {
    try {
        req.session.destroy((err) => {
          res.redirect("/");
        });
    } catch (error) {
      next(error);
    }
  };
};
