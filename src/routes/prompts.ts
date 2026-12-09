import { Router } from 'express';
import { createPrompt } from '../services/promptService';

const router = Router();

router.post('/', async (req, res) => {
  try {
    console.log('POST /api/prompts received', { body: req.body });
    const result = await createPrompt(req.body);
    console.log('Created prompt', result.id);
    return res.status(201).json(result);
  } catch (err: any) {
    console.error('Error creating prompt', err);
    return res.status(500).json({ error: err.message });
  }
});

export default router;
