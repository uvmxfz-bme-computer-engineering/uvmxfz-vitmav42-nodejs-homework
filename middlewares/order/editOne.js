/**
 * Creates middleware that handles updating one order.
 *
 * @param {object} objects Shared order model or repository.
 * @returns {Function} Order-update middleware.
 */
module.exports = (objects) => {
    return async (req, res, next) => {
        try {
            const orderId = req.params.id;
            const status = req.body.status;

            if (!Object.values(objects.statuses.ORDER).includes(status)) {
                const error = new Error('Invalid order status');
                error.status = 400;
                throw error;
            }

            const order = await objects.OrderModel.findById(orderId);
            if (!order) {
                const error = new Error('Order not found');
                error.status = 404;
                throw error;
            }

            const wasCancelled = order.status === objects.statuses.ORDER.CANCELLED;

            order.status = status;
            await order.save();

            if (!wasCancelled && status === objects.statuses.ORDER.CANCELLED) {
                await Promise.all(order.items.map((item) =>
                    objects.ProductModel.findByIdAndUpdate(item._product, { $inc: { stock: item.quantity } })
                ));
            }

            res.redirect('/admin');
        } catch (error) {
            next(error);
        }
    };
};