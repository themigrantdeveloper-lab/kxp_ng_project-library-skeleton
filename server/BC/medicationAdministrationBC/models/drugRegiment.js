'use strict';

var mongoose = require('mongoose');

var drugRegimentSchema = mongoose.Schema({
    medication_description: String,
    medication_strength: String,
    time_period: String,
    dosage: String,
    duration: String,
    prescribed_quantity: String,
    dispensed_quantity: String
});

module.exports = drugRegimentSchema;
