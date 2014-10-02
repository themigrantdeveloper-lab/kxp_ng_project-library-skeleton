//addressInfo.js
'use strict';

var mongoose = require('mongoose');

var addressInfoSchema = mongoose.Schema({
    address_type: {type: String, enum: ['Residential', 'Work', 'Address']},
    street: {type: String, required: true},
    descriptive_remarks: String,
    city_town_village: String,
    lga: String,
    is_current: {type: Boolean, default: true}
});

module.exports = addressInfoSchema;