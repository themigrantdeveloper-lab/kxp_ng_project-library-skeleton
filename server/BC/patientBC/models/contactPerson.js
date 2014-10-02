//contactPerson.js
'use strict';

var mongoose = require('mongoose');

var contactPersonSchema = mongoose.Schema({
    name: {type: String, required: true},
    phone_number: {type: String, required: true},
    email: String
});

module.exports = contactPersonSchema;