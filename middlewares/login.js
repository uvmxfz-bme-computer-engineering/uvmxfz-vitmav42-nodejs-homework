/**
 * Express middleware to check if the user is authenticated as an admin.
 *
 * @param {object} objects Shared models or services used for authorization.
 * @returns {Function} Express middleware function that checks for admin authentication.
 */
module.exports = (objects) => {
  return async (req, res, next) => {
    try {
      const expectedPassword = process.env.ADMIN_PASSWORD || "admin123";
      if (typeof req.body.password === "string" && req.body.password === expectedPassword) {
        req.session.loggedIn = true;
        return req.session.save((err) => {
          if (err) {
            return next(err);
          }
          res.redirect("/admin");
        });
      }

      res.locals.error = "Wrong password.";
      return res.status(401).render("login", res.locals);
    } catch (error) {
      next(error);
    }
  };
};
