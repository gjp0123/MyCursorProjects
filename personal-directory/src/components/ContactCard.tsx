import type { Contact } from '../types/contact';

interface ContactCardProps {
  contact: Contact;
  onEdit: () => void;
  onDelete: () => void;
}

function formatBirthday(iso: string): string {
  if (!iso) return '';
  const [year, month, day] = iso.split('-');
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  return date.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' });
}

export function ContactCard({ contact, onEdit, onDelete }: ContactCardProps) {
  const fullName = `${contact.firstName} ${contact.lastName}`;
  const initials = `${contact.firstName.charAt(0)}${contact.lastName.charAt(0)}`.toUpperCase();

  return (
    <div className="contact-card">
      <div className="card-avatar">
        {contact.profilePicture ? (
          <img src={contact.profilePicture} alt={`${fullName} profile`} className="card-avatar-img" />
        ) : (
          <div className="card-avatar-initials" aria-label={`${fullName} initials`}>
            {initials}
          </div>
        )}
      </div>

      <div className="card-info">
        <h3 className="card-name">{fullName}</h3>
        {contact.phone && (
          <p className="card-detail">
            <span className="detail-icon" aria-hidden="true">📞</span>
            <a href={`tel:${contact.phone}`}>{contact.phone}</a>
          </p>
        )}
        {contact.address && (
          <p className="card-detail">
            <span className="detail-icon" aria-hidden="true">📍</span>
            <span>{contact.address}</span>
          </p>
        )}
        {contact.birthday && (
          <p className="card-detail">
            <span className="detail-icon" aria-hidden="true">🎂</span>
            <span>{formatBirthday(contact.birthday)}</span>
          </p>
        )}
      </div>

      <div className="card-actions">
        <button className="btn btn-icon" onClick={onEdit} aria-label={`Edit ${fullName}`} title="Edit">
          ✏️
        </button>
        <button className="btn btn-icon btn-icon--danger" onClick={onDelete} aria-label={`Delete ${fullName}`} title="Delete">
          🗑️
        </button>
      </div>
    </div>
  );
}
