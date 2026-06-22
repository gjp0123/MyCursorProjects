import React, { useState, useRef } from 'react';
import type { Contact, ContactFormData } from '../types/contact';

interface ContactFormProps {
  initial?: Contact;
  onSave: (data: ContactFormData) => void;
  onCancel: () => void;
}

const EMPTY_FORM: ContactFormData = {
  firstName: '',
  lastName: '',
  address: '',
  phone: '',
  profilePicture: '',
  birthday: '',
};

export function ContactForm({ initial, onSave, onCancel }: ContactFormProps) {
  const [form, setForm] = useState<ContactFormData>(
    initial ? { ...initial } : { ...EMPTY_FORM }
  );
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  function validate(): boolean {
    const newErrors: Partial<Record<keyof ContactFormData, string>> = {};
    if (!form.firstName.trim()) newErrors.firstName = 'First name is required.';
    if (!form.lastName.trim()) newErrors.lastName = 'Last name is required.';
    if (form.phone && !/^[+\d\s()./-]{0,20}$/.test(form.phone)) {
      newErrors.phone = 'Enter a valid phone number.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, profilePicture: reader.result as string }));
    };
    reader.readAsDataURL(file);
  }

  function handleRemoveImage() {
    setForm((prev) => ({ ...prev, profilePicture: '' }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    onSave({ ...form, firstName: form.firstName.trim(), lastName: form.lastName.trim() });
  }

  const isEdit = Boolean(initial);

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={isEdit ? 'Edit Contact' : 'Add Contact'}>
      <div className="modal-box">
        <h2 className="modal-title">{isEdit ? 'Edit Contact' : 'Add Contact'}</h2>
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-avatar">
            {form.profilePicture ? (
              <img src={form.profilePicture} alt="Profile preview" className="avatar-preview" />
            ) : (
              <div className="avatar-placeholder" aria-label="No profile picture">
                <span>📷</span>
              </div>
            )}
            <div className="avatar-actions">
              <button type="button" className="btn btn-outline" onClick={() => fileInputRef.current?.click()}>
                {form.profilePicture ? 'Change Photo' : 'Upload Photo'}
              </button>
              {form.profilePicture && (
                <button type="button" className="btn btn-ghost" onClick={handleRemoveImage}>
                  Remove
                </button>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                style={{ display: 'none' }}
                aria-label="Upload profile picture"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="firstName">First Name <span aria-hidden="true">*</span></label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                value={form.firstName}
                onChange={handleChange}
                placeholder="Jane"
                aria-required="true"
                aria-describedby={errors.firstName ? 'firstName-error' : undefined}
              />
              {errors.firstName && <span id="firstName-error" className="field-error">{errors.firstName}</span>}
            </div>
            <div className="form-field">
              <label htmlFor="lastName">Last Name <span aria-hidden="true">*</span></label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                value={form.lastName}
                onChange={handleChange}
                placeholder="Doe"
                aria-required="true"
                aria-describedby={errors.lastName ? 'lastName-error' : undefined}
              />
              {errors.lastName && <span id="lastName-error" className="field-error">{errors.lastName}</span>}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              placeholder="+1 (555) 000-0000"
              aria-describedby={errors.phone ? 'phone-error' : undefined}
            />
            {errors.phone && <span id="phone-error" className="field-error">{errors.phone}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="address">Address</label>
            <textarea
              id="address"
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="123 Main St, Springfield, IL 62701"
              rows={2}
            />
          </div>

          <div className="form-field">
            <label htmlFor="birthday">Birthday</label>
            <input
              id="birthday"
              name="birthday"
              type="date"
              value={form.birthday}
              onChange={handleChange}
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-outline" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {isEdit ? 'Save Changes' : 'Add Contact'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
