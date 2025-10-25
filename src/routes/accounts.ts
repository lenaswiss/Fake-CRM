import { Router } from 'express';
import { listAccounts, getAccount, createAccount, updateAccount } from '../services/accountService';

const router = Router();

// GET /accounts
router.get('/', (req, res) => {
  res.json(listAccounts());
});

// GET /accounts/:id?expand=contacts,opportunities
router.get('/:id', (req, res) => {
  const expand = req.query.expand?.toString().split(',') || [];
  const result = getAccount(req.params.id, expand);
  if (!result) return res.status(404).json({ error: 'Account not found' });
  res.json(result);
});

// POST /accounts
router.post('/', (req, res) => {
  if (!req.body.name) return res.status(400).json({ error: 'name is required' });
  res.status(201).json(createAccount(req.body));
});

// PATCH /accounts/:id - partial update
router.patch("/:id", (req, res) => {
  try {
    const updated = updateAccount(req.params.id, req.body);
    res.json(updated);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
