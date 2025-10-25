export interface Account {
  id: string;
  name: string;
  industry?: string | null;
  phone?: string | null;
  createdAt: string;
}

export interface Contact {
  id: string;
  accountId: string;
  firstName?: string | null;
  lastName?: string | null;
  email?: string | null;
  phone?: string | null;
  createdAt: string;
}

export interface Opportunity {
  id: string;
  accountId: string;
  name: string;
  amount?: number | null;
  stage: string;
  closeDate?: string | null;
  createdAt: string;
}
