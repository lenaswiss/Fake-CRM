import { v4 as uuidv4 } from "uuid";
import { readJSON, writeJSON } from "../storage/jsonStore";
import { getAccount } from "./accountService";
import { Contact } from "../types/entities";

const file = "contacts.json";

export function listContacts(): Contact[] {
  return readJSON(file);
}

export function getContact(id: string, expand: string[] = []) {
  const contacts = readJSON(file) as Contact[];
  const contact = contacts.find((c) => c.id === id);
  if (!contact) return null;

  const result: any = { ...contact };

  if (expand.includes("account") && contact.accountId) {
    result.account = getAccount(contact.accountId);
  }

  return result;
}

export function createContact(data: any): Contact {
  // REQUIRE LAST NAME ONLY
  if (!data.lastName) {
    throw new Error("lastName is required");
  }

  // accountId is optional — but if provided → it must exist
  if (data.accountId) {
    const account = getAccount(data.accountId);
    if (!account) {
      throw new Error("Account does not exist");
    }
  }

  const contacts = readJSON(file) as Contact[];

  const newContact: Contact = {
    id: uuidv4(),
    accountId: data.accountId ?? null, // null if omitted
    firstName: data.firstName ?? null,
    lastName: data.lastName,
    email: data.email ?? null,
    phone: data.phone ?? null,
    createdAt: new Date().toISOString(),
  };

  contacts.push(newContact);
  writeJSON(file, contacts);

  return newContact;
}

export function updateContact(id: string, data: any): Contact {
  const contacts = readJSON(file) as Contact[];
  const contact = contacts.find((c) => c.id === id);
  if (!contact) {
    throw new Error('Contact not found');
  }

  // If accountId provided – validate it exists
  if (data.accountId) {
    const account = getAccount(data.accountId);
    if (!account) {
      throw new Error('Account does not exist');
    }
    contact.accountId = data.accountId;
  }

  if (data.firstName !== undefined) contact.firstName = data.firstName;
  if (data.lastName !== undefined) contact.lastName = data.lastName; // lastName can be changed
  if (data.email !== undefined) contact.email = data.email;
  if (data.phone !== undefined) contact.phone = data.phone;

  writeJSON(file, contacts);
  return contact;
}
