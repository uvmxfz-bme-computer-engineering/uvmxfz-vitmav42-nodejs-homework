const Schema = require('mongoose').Schema;

/**
 * Category document schema.
 *
 * @typedef {Object} Category
 * @property {string}   name        Display name, unique.
 * @property {string}   slug        URL-safe identifier, unique.
 * @property {string}   description Short description.
 * @property {Array<import('mongoose').Types.ObjectId>} _products Referenced Product documents.
 * @property {Date}     createdAt   Set by the timestamps option.
 * @property {Date}     updatedAt   Set by the timestamps option.
 */
const categorySchema = new Schema({
    name: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, default: '' },
    _products: [{ type: Schema.Types.ObjectId, ref: 'Product' }],
}, { timestamps: true });

module.exports = categorySchema;