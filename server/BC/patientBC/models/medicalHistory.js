//medicalHistory.js
'use strict';

var mongoose = require('mongoose');

var medicalHistorySchema = mongoose.Schema({
    symptom_description: String,
    duration_of_symptom: String,
    was_hospitalized: {type: Boolean, default: false}
});

module.exports = medicalHistorySchema;