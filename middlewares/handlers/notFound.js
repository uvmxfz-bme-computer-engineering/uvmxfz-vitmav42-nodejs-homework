/**
 * Express 404 handler: renders the "notFound" view for unmatched routes.
 *
 * @param {object} req Express request object.
 * @param {object} res Express response object.
 * @returns {void}
 */
module.exports = (req, res) => {
    res.status(404).render('notFound', { title: 'Page Not Found' });
};