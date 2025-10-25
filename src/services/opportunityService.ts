import { v4 as uuidv4 } from 'uuid';
import { readJSON, writeJSON } from '../storage/jsonStore';
import { Opportunity } from '../types/entities';
import { getAccount } from './accountService';

const file = 'opportunities.json';

export function listOpportunities() {
  return readJSON(file);
}

export function getOpportunity(id: string) {
  return readJSON(file).find((o: Opportunity) => o.id === id);
}

export function createOpportunity(data: any) {
  const { accountId, name, amount, stage, closeDate } = data;

  if (!accountId || !name) {
    throw new Error('accountId and name are required');
  }

  const opportunities = readJSON(file);

  const newOpportunity = {
    id: uuidv4(),
    accountId,
    name,
    amount: amount ?? null,
    stage: stage ?? 'new',
    closeDate: closeDate ?? null,
    createdAt: new Date().toISOString(),
  };

  opportunities.push(newOpportunity);
  writeJSON(file, opportunities);

  return newOpportunity;
}

export function updateOpportunity(id: string, data: any) {
  const opportunities = readJSON(file) as Opportunity[];
  const opp = opportunities.find((o) => o.id === id);
  if (!opp) {
    throw new Error('Opportunity not found');
  }

  // If accountId changes → verify account exists
  if (data.accountId !== undefined) {
    const account = getAccount(data.accountId);
    if (!account) throw new Error('Account does not exist');
    opp.accountId = data.accountId;
  }

  if (data.name !== undefined) opp.name = data.name;
  if (data.amount !== undefined) opp.amount = data.amount;
  if (data.stage !== undefined) opp.stage = data.stage;
  if (data.closeDate !== undefined) opp.closeDate = data.closeDate;

  writeJSON(file, opportunities);
  return opp;
}
