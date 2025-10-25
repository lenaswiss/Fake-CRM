import { Router } from 'express';
import { listContacts, getContact, createContact, updateContact } from '../services/contactService';

const router = Router();

// GET /contacts
router.get('/', (req, res) => {
  res.json(listContacts());
});

// GET /contacts/:id
router.get('/:id', (req, res) => {
  const expand = req.query.expand?.toString().split(',') || [];
  const contact = getContact(req.params.id, expand);
  if (!contact) return res.status(404).json({ error: 'Contact not found' });
  res.json(contact);
});

// POST /contacts  (lastName required, accountId optional)
router.post('/', (req, res) => {
  try {
    const newContact = createContact(req.body);
    res.status(201).json(newContact);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// PATCH /contacts/:id - partial update
router.patch("/:id", (req, res) => {
  try {
    const updatedContact = updateContact(req.params.id, req.body);
    res.json(updatedContact);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
