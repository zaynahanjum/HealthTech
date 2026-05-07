const db = require('../config/db');

exports.createPrescription = (req, res) => {

    const {
        patient_id,
        medicines,
        diagnosis,
        notes
    } = req.body;

    const sql = `
    INSERT INTO prescriptions
    (doctor_id, patient_id, medicines, diagnosis, notes)
    VALUES (?,?,?,?,?)
    `;

    db.run(sql, [
        req.user.id,
        patient_id,
        medicines,
        diagnosis,
        notes
    ], function(err) {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: 'Prescription Created'
        });
    });
};

exports.getDoctorPrescriptions = (req, res) => {

    db.all(
        `SELECT * FROM prescriptions WHERE doctor_id = ?`,
        [req.user.id],
        (err, rows) => {

            res.json(rows);
        }
    );
};

exports.getPatientPrescriptions = (req, res) => {

    db.all(
        `SELECT * FROM prescriptions WHERE patient_id = ?`,
        [req.user.id],
        (err, rows) => {

            res.json(rows);
        }
    );
};