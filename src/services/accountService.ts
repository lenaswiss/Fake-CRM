import { v4 as uuidv4 } from 'uuid';
import { readJSON, writeJSON } from '../storage/jsonStore';
import { listContacts } from './contactService';
import { listOpportunities } from './opportunityService';
import { Account, Contact, Opportunity } from '../types/entities';

const file = 'accounts.json';

export function listAccounts() {
  return readJSON(file);
}

export function getAccount(id: string, expand: string[] = []) {
  const accounts = readJSON(file);
  const account = accounts.find((a: Account) => a.id === id);
  if (!account) return null;

  const result: any = { ...account };

  if (expand.includes('contacts')) {
    result.contacts = listContacts().filter((c: Contact) => c.accountId === id);
  }

  if (expand.includes('opportunities')) {
    result.opportunities = listOpportunities().filter((o: Opportunity) => o.accountId === id);
  }

  return result;
}

export function createAccount(data: any) {
  const accounts = readJSON(file);
  const newAccount = {
    id: uuidv4(),
    name: data.name,
    industry: data.industry || null,
    phone: data.phone || null,
    createdAt: new Date().toISOString(),
  };
  accounts.push(newAccount);
  writeJSON(file, accounts);
  return newAccount;
}

export function updateAccount(id: string, data: any) {
  const accounts = readJSON(file) as Account[];
  const account = accounts.find((a) => a.id === id);
  if (!account) {
    throw new Error('Account not found');
  }

  if (data.name !== undefined) account.name = data.name;
  if (data.industry !== undefined) account.industry = data.industry;
  if (data.phone !== undefined) account.phone = data.phone;

  writeJSON(file, accounts);
  return account;
}