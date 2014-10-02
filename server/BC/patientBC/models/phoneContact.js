//phoneContact.js
'use strict';

var mongoose = require('mongoose');

var phoneContactSchema = mongoose.Schema({
    is_working: {type: Boolean, default: true},
    phone_number: {type: String}
});

module.exports = phoneContactSchema;