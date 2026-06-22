import { useState, useEffect } from 'react';
import type { Contact, ContactFormData } from '../types/contact';

const STORAGE_KEY = 'personal-directory-contacts';

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function loadContacts(): Contact[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Contact[];
  } catch {
    return [];
  }
}

function saveContacts(contacts: Contact[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
}

export function useContacts() {
  const [contacts, setContacts] = useState<Contact[]>(loadContacts);

  useEffect(() => {
    saveContacts(contacts);
  }, [contacts]);

  function addContact(data: ContactFormData): Contact {
    const contact: Contact = { id: generateId(), ...data };
    setContacts((prev) => [...prev, contact]);
    return contact;
  }

  function updateContact(id: string, data: ContactFormData): void {
    setContacts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...data } : c))
    );
  }

  function deleteContact(id: string): void {
    setContacts((prev) => prev.filter((c) => c.id !== id));
  }

  return { contacts, addContact, updateContact, deleteContact };
}
