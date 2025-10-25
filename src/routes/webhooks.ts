import { Router } from 'express';
import { readJSON, writeJSON } from '../utils/fileStore';
import axios from 'axios';

const router = Router();
const file = 'webhooks.json';

// GET /webhooks - list registered webhook endpoints
router.get('/', (req, res) => {
  const hooks = readJSON(file);
  res.json(hooks);
});

// POST /webhooks/register - register webhook endpoint URL
router.post('/register', (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'url is required' });

  const hooks = readJSON(file);
  hooks.push({ url });
  writeJSON(file, hooks);

  res.status(201).json({ message: 'Webhook registered', url });
});

// POST /webhooks/test - manually send test webhook
router.post('/test', async (req, res) => {
  const hooks = readJSON(file);

  for (const hook of hooks) {
    await axios.post(hook.url, { test: true }).catch(() => {});
  }

  res.json({ sent: hooks.length });
});

export async function sendContactCreatedWebhook(id: string) {
  const hooks = readJSON(file);

  for (const hook of hooks) {
    await axios.post(hook.url, { id }).catch(() => {}); // Ignore failures to avoid blocking CRM
  }
}

export default router;
