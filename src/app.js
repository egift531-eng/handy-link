const express = require('express');
const router = express.Router();

// Mock Data
let artisans = [
    { 
        id: 1, 
        name: "Abiola Johnson", 
        category: "Carpenter", 
        rating: 4.8, 
        verified: true, 
        online: true, 
        lat: 6.5244, 
        lng: 3.3792,
        guarantors: ["Verified", "Verified"],
        portfolio: ["Project A", "Project B"]
    },
    { 
        id: 2, 
        name: "Musa Kareem", 
        category: "Plumber", 
        rating: 4.5, 
        verified: true, 
        online: true, 
        lat: 6.5355, 
        lng: 3.3681,
        guarantors: ["Verified", "Verified"],
        portfolio: ["Piping Work"]
    }
];

let jobs = [];

// Routes
router.get('/artisans', (req, res) => {
    res.json(artisans.filter(a => a.online));
});

router.post('/book', (req, res) => {
    const { artisanId, clientId, task } = req.body;
    const pin = Math.floor(1000 + Math.random() * 9000).toString();
    const job = { id: Date.now(), artisanId, clientId, task, pin, status: 'booked' };
    jobs.push(job);
    res.json(job);
});

router.post('/start-job', (req, res) => {
    const { jobId, pin } = req.body;
    const job = jobs.find(j => j.id === jobId);
    if (job && job.pin === pin) {
        job.status = 'started';
        res.json({ success: true, message: 'Job started successfully' });
    } else {
        res.status(400).json({ success: false, message: 'Invalid PIN' });
    }
});

module.exports = router;
