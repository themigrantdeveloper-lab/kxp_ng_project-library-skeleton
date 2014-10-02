//index.js
'use strict';
var express = require('express'),
    router = express.Router();

var reqh = require('../requestHandlers/index');

router.route('/medicationAdministration/:patientId')
    .get(reqh.getAllPatientDrugAdministrations)
    .post(reqh.createPatientDrugAdministration);

router.route('/medicationAdministration/:patientId/:medicationId')
    .get(reqh.getPatientDrugAdministrationById)
    .delete(reqh.deletePatientDrugAdministrationById)
    .put(reqh.updatePatientDrugAdministrationById);

module.exports = router;