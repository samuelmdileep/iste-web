const express = require('express');
const router = express.Router();
const Certificate = require('../models/Certificate'); // Make sure path is correct
const auth = require('../middleware/auth'); // Your auth middleware

// GET certificates by email (for public frontend access)
// Example: /api/certificates?email=test@example.com
router.get('/', async (req, res) => {
    const { email } = req.query; // Use req.query for GET parameters

    if (!email) {
        return res.status(400).json({ message: 'Email query parameter is required.' });
    }

    try {
        // Change findOne to find to get all certificates for the email
        const certificates = await Certificate.find({ userEmail: email });

        if (certificates.length === 0) { return res.status(404).json({ success: false, message: 'No certificates found for this email.' }); 
        }

        // Return the array of certificates, mapping to include only relevant public fields
        res.json({ success: true, certificates: certificates.map(cert => ({
            eventName: cert.eventName, 
            certificateURL: cert.certificateURL, 
            issuedDate: cert.issuedDate, 
            verificationCode: cert.verificationCode, 
            // You might want to include _id as well if the frontend needs it for unique keys
            _id: cert._id 
        }))});
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ success: false, message: 'Server error fetching certificates.' });
    }
});

// ADMIN ONLY ROUTES
// POST a new certificate (admin only)
router.post('/', auth, async (req, res) => {
    if (req.user.user_level !== "admin") {
        return res.status(403).json({ message: "Access denied. Admins only." });
    }

    const { userEmail, eventName, certificateURL, verificationCode } = req.body;

    try {
        const newCertificate = new Certificate({ userEmail, eventName, certificateURL, verificationCode });
        await newCertificate.save();
        res.status(201).json(newCertificate);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// PUT update certificate by ID (admin only)
router.put('/:id', auth, async (req, res) => {
    if (req.user.user_level !== "admin") {
        return res.status(403).json({ message: "Access denied. Admins only." });
    }

    const { userEmail, eventName, certificateURL, verificationCode } = req.body;

    try {
        const updatedCertificate = await Certificate.findByIdAndUpdate(
            req.params.id,
            { userEmail, eventName, certificateURL, verificationCode },
            { new: true, runValidators: true }
        );

        if (!updatedCertificate) {
            return res.status(404).json({ message: "Certificate not found" });
        }

        res.json(updatedCertificate);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// DELETE certificate by ID (admin only)
router.delete('/:id', auth, async (req, res) => {
    if (req.user.user_level !== "admin") {
        return res.status(403).json({ message: "Access denied. Admins only." });
    }

    try {
        const deletedCertificate = await Certificate.findByIdAndDelete(req.params.id);
        if (!deletedCertificate) {
            return res.status(404).json({ message: "Certificate not found" });
        }
        res.json({ message: "Certificate deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;