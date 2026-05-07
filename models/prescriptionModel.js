const db = require('../config/db');

const createPrescription = (data, callback) => {
    const sql = `
    INSERT INTO prescriptions
    (doctor_id, patient_id, medicines, diagnosis, notes)
    VALUES (?,?,?,?,?)
    `;

    db.run(sql, [
        data.doctor_id,
        data.patient_id,
        data.medicines,
        data.diagnosis,
        data.notes
    ], callback);
};

module.exports = {
    createPrescription
};