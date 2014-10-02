//patient.js
'use strict';

var mongoose = require('mongoose'),
    contactPersonSchema = require('./contactPerson'),
    phoneContactSchema = require('./phoneContact'),
    addressInfoSchema = require('./addressInfo'),
    pregnancyInfoSchema = require('./pregnancyInfo'),
    medicalHistorySchema = require('./medicalHistory');


var patientSchema = mongoose.Schema({
    surname: {type: String, required: true},
    first_name: {type: String, required: true},
    other_names: String,
    gender: {type: String, enum: ['Male', 'Female'], required: true},
    marital_status: {type: String, enum: ['Single', 'Married', 'Divorced', 'Widowed', 'Others']},
    birth_date: {type: Date, required: true},
    date_confirmed: Date,
    educational_level: {type: String, enum: ['None', 'Primary', 'Quaranic', 'Secondary', 'Post Secondary']},
    hiv_status_at_registration: {type: String, enum:['HIV+none ART', 'HIV+ART']},
    registration_date: {type: Date, default: new Date()},
    address_info: [addressInfoSchema],
    contact_person: [contactPersonSchema],
    phone_contact: [phoneContactSchema],
    pregnancy_info: pregnancyInfoSchema,
    medical_history: [medicalHistorySchema]
});

module.exports = mongoose.model('patient', patientSchema);