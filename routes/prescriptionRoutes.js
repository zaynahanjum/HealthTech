const router = require('express').Router();

const auth = require('../middleware/authMiddleware');

const role = require('../middleware/roleMiddleware');

const prescriptionController =
require('../controllers/prescriptionController');

router.post(
    '/',
    auth,
    role('doctor'),
    prescriptionController.createPrescription
);

router.get(
    '/doctor',
    auth,
    role('doctor'),
    prescriptionController.getDoctorPrescriptions
);

router.get(
    '/patient',
    auth,
    role('patient'),
    prescriptionController.getPatientPrescriptions
);

module.exports = router;