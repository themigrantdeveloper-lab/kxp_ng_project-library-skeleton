//medicationAdministration.js
'use strict';
var mongoose = require('mongoose'),
    drugRegimentSchema = require('./drugRegiment');

var medicationAdministrationSchema = mongoose.Schema({
    date_of_dispensation: Date,
    date_of_visit: Date,
    patient_height: String,
    patient_weight: String,
    type_of_visit: {type: String, enum:['Initial Visit','Follow-Up Visit']},
    drug_regiment : [drugRegimentSchema],
    is_current: {type: Boolean, default: true},
    patient_id: {type: mongoose.Schema.Types.ObjectId, ref:'patient', required: true}
});

module.exports = mongoose.model('Sample', medicationAdministrationSchema);