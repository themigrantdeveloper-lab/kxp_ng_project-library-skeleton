//index.js
'use strict';
var express = require('express'),
    router = express.Router();

var reqh = require('../requestHandlers/index');

router.route('/patient')
    .get(reqh.getAllPatients)
    .post(reqh.createPatient);

router.route('/patient/:patientId')
    .get(reqh.getPatientById)
    .put(reqh.updatePatientById)
    .delete(reqh.deletePatientById);

router.route('/patient-address/:patientId/:addressId')
    .get(reqh.getPatientAddressById)
    .delete(reqh.deletePatientAddressById)
    .put(reqh.updatePatientAddressById);

router.route('/patient-contact-person/:patientId/:contactId')
    .get(reqh.getPatientContactPersonById)
    .delete(reqh.deletePatientContactPersonById)
    .put(reqh.updatePatientContactPersonById);

router.route('/patient-phone/:patientId/:phoneId')
    .get(reqh.getPatientPhoneContactById)
    .delete(reqh.deletePatientPhoneContactById)
    .put(reqh.updatePatientPhoneContactById);

module.exports = router;