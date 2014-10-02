//api.js
'use strict';

var router = require('express').Router();

/* call in all the parts here before the catch all route for api calls */

require('../BC/medicationAdministrationBC/routes');
require('../BC/patientBC/routes');

router.all('*', function(req, res){
//    res.render('errorPage'); or a redirect in the future.
    res.status(404).end();
});

module.exports = router;