import { useState, useMemo } from 'react';
import { useContacts } from './hooks/useContacts';
import { ContactCard } from './components/ContactCard';
import { ContactForm } from './components/ContactForm';
import { ConfirmDialog } from './components/ConfirmDialog';
import type { Contact, ContactFormData } from './types/contact';
import './App.css';

type ModalState =
  | { type: 'none' }
  | { type: 'add' }
  | { type: 'edit'; contact: Contact }
  | { type: 'delete'; contact: Contact };

export default function App() {
  const { contacts, addContact, updateContact, deleteContact } = useContacts();
  const [modal, setModal] = useState<ModalState>({ type: 'none' });
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return contacts;
    return contacts.filter(
      (c) =>
        c.firstName.toLowerCase().includes(q) ||
        c.lastName.toLowerCase().includes(q) ||
        c.phone.includes(q) ||
        c.address.toLowerCase().includes(q)
    );
  }, [contacts, search]);

  const sorted = useMemo(
    () => [...filtered].sort((a, b) => a.lastName.localeCompare(b.lastName) || a.firstName.localeCompare(b.firstName)),
    [filtered]
  );

  function handleSave(data: ContactFormData) {
    if (modal.type === 'add') {
      addContact(data);
    } else if (modal.type === 'edit') {
      updateContact(modal.contact.id, data);
    }
    setModal({ type: 'none' });
  }

  function handleConfirmDelete() {
    if (modal.type === 'delete') {
      deleteContact(modal.contact.id);
    }
    setModal({ type: 'none' });
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="header-title-group">
            <span className="header-icon" aria-hidden="true">📒</span>
            <h1 className="header-title">Personal Directory</h1>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => setModal({ type: 'add' })}
            aria-label="Add new contact"
          >
            + Add Contact
          </button>
        </div>
      </header>

      <main className="app-main">
        <div className="search-bar-wrapper">
          <span className="search-icon" aria-hidden="true">🔍</span>
          <input
            className="search-input"
            type="search"
            placeholder="Search by name, phone, or address…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search contacts"
          />
          {search && (
            <button
              className="search-clear"
              onClick={() => setSearch('')}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        {contacts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon" aria-hidden="true">👥</div>
            <h2>No contacts yet</h2>
            <p>Add your first contact to get started.</p>
            <button className="btn btn-primary" onClick={() => setModal({ type: 'add' })}>
              + Add Contact
            </button>
          </div>
        ) : sorted.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon" aria-hidden="true">🔎</div>
            <h2>No results found</h2>
            <p>Try a different search term.</p>
          </div>
        ) : (
          <div className="contacts-count" aria-live="polite">
            {sorted.length} contact{sorted.length !== 1 ? 's' : ''}
            {search && ` matching "${search}"`}
          </div>
        )}

        <ul className="contacts-list" aria-label="Contacts">
          {sorted.map((contact) => (
            <li key={contact.id}>
              <ContactCard
                contact={contact}
                onEdit={() => setModal({ type: 'edit', contact })}
                onDelete={() => setModal({ type: 'delete', contact })}
              />
            </li>
          ))}
        </ul>
      </main>

      {modal.type === 'add' && (
        <ContactForm
          onSave={handleSave}
          onCancel={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'edit' && (
        <ContactForm
          initial={modal.contact}
          onSave={handleSave}
          onCancel={() => setModal({ type: 'none' })}
        />
      )}

      {modal.type === 'delete' && (
        <ConfirmDialog
          message={`Delete ${modal.contact.firstName} ${modal.contact.lastName}? This cannot be undone.`}
          onConfirm={handleConfirmDelete}
          onCancel={() => setModal({ type: 'none' })}
        />
      )}
    </div>
  );
}
