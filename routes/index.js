import express from 'express';

import db from '../models/index.js'; // contains Personne model already initialized

const router = express.Router();

router.get('/', async (req, res) => {
    const personnes = await db.Personne.findAll();
    res.render('layout', { personnes, message: 'Hello there!' });
});
  
export default router;