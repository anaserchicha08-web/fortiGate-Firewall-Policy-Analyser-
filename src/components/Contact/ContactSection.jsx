import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import styles from './ContactSection.module.css';

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    model: 'FortiGate 100F',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Work Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid work email address';
    }
    if (!formData.company.trim()) {
      newErrors.company = 'Company name is required';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please provide details about your inquiry';
    } else if (formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      setSubmitted(true);
    }
  };

  return (
    <section id="contact" className="section-container">
      <div className="section-header-tag">
        <Mail size={14} /> Enterprise Consultation
      </div>

      <h2 className="section-title">
        Schedule a Security Policy Audit Consultation
      </h2>

      <p className="section-subtitle">
        Connect with our certified Fortinet cybersecurity engineers to learn more about custom AI policy auditing workflows for your infrastructure.
      </p>

      <div className={styles.contactGrid}>
        <div className={styles.contactInfoCard}>
          <h3 className={styles.infoTitle}>Enosis Group</h3>
          <p className={styles.infoDesc}>
            Empowering enterprise NetOps & SecOps teams with intelligent firewall telemetry analysis and automated zero-trust compliance.
          </p>

          <div className={styles.infoList}>
            <div className={styles.infoItem}>
              <div className={styles.infoIconBox}>
                <Mail size={20} />
              </div>
              <div>
                <div className={styles.infoLabel}>Email Security Desk</div>
                <div className={styles.infoVal}>contact@enosis.com</div>
              </div>
            </div>

            <div className={styles.infoItem}>
              <div className={styles.infoIconBox}>
                <Phone size={20} />
              </div>
              <div>
                <div className={styles.infoLabel}>Global Support Hotline</div>
                <div className={styles.infoVal}>+1 (800) 555-ENOSIS</div>
              </div>
            </div>

            <div className={styles.infoItem}>
              <div className={styles.infoIconBox}>
                <MapPin size={20} />
              </div>
              <div>
                <div className={styles.infoLabel}>Cybersecurity Headquarters</div>
                <div className={styles.infoVal}>Zurich & Tech Hub, Cyber Center</div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.formCard}>
          {submitted ? (
            <div className={styles.successBanner}>
              <CheckCircle2 size={36} color="#064E3B" style={{ flexShrink: 0 }} />
              <div>
                <h4 style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: '0.25rem' }}>Inquiry Received!</h4>
                <p style={{ fontSize: '0.9rem' }}>
                  Thank you, <strong>{formData.fullName}</strong>. An Enosis cybersecurity specialist will reach out to <strong>{formData.email}</strong> within 24 hours.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className={styles.formRow}>
                <div className={styles.fieldGroup}>
                  <label className={styles.label}>Full Name *</label>
                  <input 
                    type="text" 
                    className={`${styles.input} ${errors.fullName ? styles.inputError : ''}`}
                    placeholder="e.g. Alexander Vance"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  />
                  {errors.fullName && <span className={styles.errorMsg}>{errors.fullName}</span>}
                </div>

                <div className={styles.fieldGroup}>
                  <label className={styles.label}>Work Email *</label>
                  <input 
                    type="email" 
                    className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                    placeholder="alexander@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                  {errors.email && <span className={styles.errorMsg}>{errors.email}</span>}
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.fieldGroup}>
                  <label className={styles.label}>Organization / Company *</label>
                  <input 
                    type="text" 
                    className={`${styles.input} ${errors.company ? styles.inputError : ''}`}
                    placeholder="Enterprise Ltd."
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  />
                  {errors.company && <span className={styles.errorMsg}>{errors.company}</span>}
                </div>

                <div className={styles.fieldGroup}>
                  <label className={styles.label}>FortiGate Appliance Model</label>
                  <select 
                    className={styles.select}
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                  >
                    <option value="FortiGate 60F / 80F">FortiGate 60F / 80F (Branch)</option>
                    <option value="FortiGate 100F / 200F">FortiGate 100F / 200F (Campus)</option>
                    <option value="FortiGate 600E / 1000F">FortiGate 600E / 1000F (Enterprise)</option>
                    <option value="FortiGate VM / Cloud">FortiGate VM / AWS / Azure</option>
                    <option value="Multi-Cluster Environment">Multi-Cluster Enterprise</option>
                  </select>
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <label className={styles.label}>Inquiry Message *</label>
                <textarea 
                  rows="4" 
                  className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                  placeholder="Describe your current firewall policy auditing requirements..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
                {errors.message && <span className={styles.errorMsg}>{errors.message}</span>}
              </div>

              <button type="submit" className={styles.submitBtn}>
                <Send size={18} />
                <span>Submit Consultation Request</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
