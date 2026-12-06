/**
 * Creates middleware that loads all products for a request, optionally filtering by category.
 *
 * @param {object} objects Shared product model or repository.
 * @returns {Function} Product-loading middleware.
 */
module.exports = (objects) => {
  return async (req, res, next) => {
    try {
      const categorySlug = typeof req.query.category === "string" ? req.query.category.trim() : "";
      const category = categorySlug
        ? await objects.CategoryModel.findOne({ slug: categorySlug.toLowerCase() })
            .collation({ locale: "en", strength: 2 })
            .lean()
        : null;

      let products = await objects.ProductModel.find({ stock: { $gt: 0 }, status: objects.statuses.PRODUCT.ACTIVE })
        .populate("_category")
        .lean();
      if (category) {
        products = products.filter(
          (product) => product._category && String(product._category._id) === String(category._id)
        );
      } else if (categorySlug) {
        products = [];
      }
      res.locals.products = products;
      res.locals.selectedCategory = category;
      next();
    } catch (error) {
      next(error);
    }
  };
};
