//index.js
'use strict';


var read = require('../read_services/index'),
    write = require('../write_services/index');


function patient_drug(args){
    return {
        patientId: args.params.patientId,
        medicationId: args.params.medicationId
    };
}

/*********** |  READ HANDLES  | ***********/
exports.getAllPatientDrugAdministrations = function(req, res){
    //do some awesome stuff!
    read.getAllPatientDrugAdministrations(req.params.patientId);

};

exports.getPatientDrugAdministrationById = function(req, res){
    //do some more
    var args = patient_drug(req);
    read.getAllPatientDrugAdministrations(args.patientId, args.medicationId);
};

/*********** |  WRITE HANDLES  | ***********/
exports.deletePatientDrugAdministrationById = function(req, res){
    var args = patient_drug(req);
    write.deletePatientDrugAdministrationById(args.patientId, args.medicationId);
};

exports.updatePatientDrugAdministrationById = function(req, res){
    // do something awesome with req.params.patientId and req.params.medicationId
    var args = patient_drug(req);
    write.updatePatientDrugAdministrationById(args.patientId, args.medicationId);
};

exports.createPatientDrugAdministration = function(req, res){
    write.createPatientDrugAdministration();
};