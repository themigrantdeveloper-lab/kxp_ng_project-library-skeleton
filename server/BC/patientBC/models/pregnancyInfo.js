//pregnancyInfo.js
'use strict';

var mongoose = require('mongoose');

var pregnancyInfoSchema = mongoose.Schema({
    last_menstruation_date: Date,
    gestation_age: String,
    expected_date_of_delivery: Date
});

module.exports = pregnancyInfoSchema;