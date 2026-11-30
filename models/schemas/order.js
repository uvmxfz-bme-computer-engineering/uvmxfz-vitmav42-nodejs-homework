const Schema = require('mongoose').Schema;
const orderItemSchema = require('./orderItem');
/**
 * @typedef {Object} Order
 * @property {import('mongoose').Types.ObjectId} _id           Document id assigned by MongoDB.
 * @property {string}           customerEmail   Contact and account e-mail, validated and lowercased.
 * @property {OrderItem[]}      items           Ordered line items.
 * @property {string}           status          One of ORDER_STATUSES; defaults to "pending".
 * @property {string}           shippingAddress Formatted shipping address.
 * @property {string}           notes           Optional internal customer note.
 * @property {Date}             createdAt       Set by the timestamps option.
 * @property {Date}             updatedAt       Set by the timestamps option.
 */

const ORDER_STATUSES = Object.values(require('../statuses').ORDER);

const emailValidator = require("email-validator");

const orderSchema = new Schema(
  {
    customerEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      validate: {
        validator: emailValidator.validate,
        message: props => `${props.value} is not a valid email address!`,
      },
    },
    items: [orderItemSchema],
    status: {
      type: String,
      default: "pending",
      enum: ORDER_STATUSES,
    },
    shippingAddress: {
      type: String,
      default: "",
    },
    notes: {
      type: String,
      default: "",
    },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } },
);

module.exports = orderSchema;
