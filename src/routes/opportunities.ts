import { Router } from 'express';
import {
  listOpportunities,
  getOpportunity,
  createOpportunity,
  updateOpportunity
} from '../services/opportunityService';
import { listContacts } from '../services/contactService';
import { Contact } from '../types/entities';

const router = Router();

// GET /opportunities - list all opportunities
router.get('/', (req, res) => {
  res.json(listOpportunities());
});

// GET /opportunities/:id - get one opportunity with optional expand
router.get('/:id', (req, res) => {
  const expand = req.query.expand?.toString().split(',') || [];
  const opp = getOpportunity(req.params.id);

  if (!opp) return res.status(404).json({ error: 'Opportunity not found' });

  // Expand related data
  const result: any = { ...opp };

  if (expand.includes('contacts')) {
    // Many-to-many: get contacts linked to this opportunity
    const roles = require('../storage/jsonStore').readJSON('opportunityContactRoles.json');
    const linked = roles.filter((r: any) => r.opportunityId === opp.id);
    const contacts = listContacts();
    result.contacts = linked.map((l: any) => contacts.find((c: Contact) => c.id === l.contactId));
  }

  res.json(result);
});

// POST /opportunities - create opportunity
router.post('/', (req, res) => {
  try {
    const newOpp = createOpportunity(req.body);
    res.status(201).json(newOpp);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// PATCH /opportunities/:id - partial update
router.patch("/:id", (req, res) => {
  try {
    const updated = updateOpportunity(req.params.id, req.body);
    res.json(updated);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;