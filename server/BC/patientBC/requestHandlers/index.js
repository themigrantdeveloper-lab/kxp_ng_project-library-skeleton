//index.js
'use strict';

var read = require('../read_services/index'),
    write = require('../write_services/index');

function patient_address(args){
    return {
        patientId: args.params.patientId,
        addressId: args.params.addressId
    };
}

function patient_contact(args){
    return {
        patientId: args.params.patientId,
        contactId: args.params.contactId
    };
}

function patient_phone(args){
    return {
        patientId: args.params.patientId,
        phoneId: args.params.phoneId
    };
}

/*********** |  READ HANDLES  | ***********/

exports.getAllPatients = function(req, res){
    var patients = read.getAllPatients();
    //send patients out
};

exports.getPatientById = function(req, res){
    read.getPatientById(req.params.patientId);
};

exports.getPatientAddressById = function(req, res){
    var args = patient_address(req);
    read.getPatientAddressById(args.patientId, args.addressId);
};

exports.getPatientContactPersonById = function(req, res){
    var args = patient_contact(req);
    read.getPatientContactPersonById(args.patientId, args.contactId);
};

exports.getPatientPhoneContactById = function(req, res){
    var args = patient_phone(req);
    read.getPatientPhoneContactById(args.patientId, args.phoneId);
};



/*********** |  WRITE HANDLES  | ***********/

exports.createPatient = function(req, res){
    write.createPatient();
};

exports.updatePatientById = function(req, res){
    write.updatePatientById(req.params.patientId);
};

exports.deletePatientById = function(req, res){
    write.deletePatientById(req.params.patientId);
};

exports.deletePatientAddressById = function(req, res){
    var args = patient_address(req);
    write.deletePatientAddressById(args.patientId, args.addressId);
};

exports.updatePatientAddressById = function(req, res){
    var args = patient_address(req);
    write.updatePatientAddressById(args.patientId, args.addressId);
};

exports.deletePatientContactPersonById = function(req, res){
    var args = patient_contact(req);
    write.deletePatientContactPersonById(args.patientId, args.contactId);
};

exports.updatePatientContactPersonById = function(req, res){
    var args = patient_contact(req);
    write.updatePatientContactPersonById(args.patientId, args.contactId);
};

exports.deletePatientPhoneContactById = function(req, res){
    var args = patient_phone(req);
    write.deletePatientPhoneContactById(args.patientId, args.phoneId);
};

exports.updatePatientPhoneContactById = function(req, res){
    var args = patient_phone(req);
    write.updatePatientPhoneContactById(args.patientId, args.phoneId);
};