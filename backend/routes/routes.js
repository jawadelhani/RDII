import express from 'express';
import db from '../db.js'; 
import { verifyToken } from '../middleware/auth.js';


const router = express.Router();


router.get('/chapitres/:titre_id', verifyToken, (req, res) => {
  const { titre_id } = req.params;
  db.query('SELECT * FROM chapitres WHERE titre_id = ?', [titre_id], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

router.get('/sections/:chapitre_id',verifyToken, (req, res) => {
  const { chapitre_id } = req.params;
  db.query('SELECT * FROM sections WHERE chapitre_id = ?', [chapitre_id], (err, results) => {
    if (err) {console.error(err);
     return res.status(500).json({ error: err });}
    res.json(results);
  });
});

export default router;
