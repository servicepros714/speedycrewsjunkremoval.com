import { useState } from 'react';
import business from '../data/business.js';
import styles from './EstimateWizard.module.css';

const STEPS = ['Service Area', 'Junk Type', 'Your Info'];

const JUNK_TYPES = [
  { id: 'household', label: 'Household Items', sublabel: 'Furniture, appliances, general clutter' },
  { id: 'storage', label: 'Storage Unit', sublabel: 'Items from a storage locker' },
  { id: 'construction', label: 'Construction Debris', sublabel: 'Drywall, wood, renovation materials' },
  { id: 'misc', label: 'Miscellaneous', sublabel: 'Mixed or other items' },
];

function formatPhone(digits) {
  const d = digits.slice(0, 10);
  if (d.length <= 3) return d;
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

export default function EstimateWizard() {
  const [step, setStep] = useState(0);
  const [inServiceArea, setInServiceArea] = useState(null); // true | false | null
  const [junkType, setJunkType] = useState(null);
  const [name, setName] = useState('');
  const [phoneDigits, setPhoneDigits] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const canNext = () => {
    if (step === 0) return inServiceArea !== null;
    if (step === 1) return junkType !== null;
    return true;
  };

  const handleNext = () => {
    if (!canNext()) return;
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const handleBack = () => {
    setStep((s) => Math.max(s - 1, 0));
  };

  const handlePhoneKeyDown = (e) => {
    const allowedKeys = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'];
    if (allowedKeys.includes(e.key)) return;
    if (!/^[0-9]$/.test(e.key)) {
      e.preventDefault();
    }
  };

  const handlePhonePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text');
    const digits = pasted.replace(/\D/g, '').slice(0, 10);
    setPhoneDigits(digits);
  };

  const handlePhoneChange = (e) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
    setPhoneDigits(digits);
  };

  const submitEnabled = name.trim().length > 0 && phoneDigits.length === 10;

  const handleSubmit = () => {
    if (!submitEnabled) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main className={styles.page}>
        <div className={`container ${styles.container}`}>
          <div className={styles.confirmWrap}>
            <div className={styles.confirmIcon}>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="12" fill="#2E9E5B" />
                <path d="M7 12.5l3.2 3.2L17 8.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h1 className={styles.confirmTitle}>Request received</h1>
            <p className={styles.confirmCopy}>
              Thanks, {name.split(' ')[0] || 'there'}. A dispatcher will call you at{' '}
              {formatPhone(phoneDigits)} shortly to confirm your free estimate.
            </p>
            <a href={business.phoneHref} className={styles.confirmCall}>
              Or call us now: {business.phone}
            </a>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className={`container ${styles.container}`}>
        <div className={styles.trustBadge}>
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={styles.trustIcon}>
            <circle cx="10" cy="10" r="10" fill="#2E9E5B" />
            <path d="M5.5 10.2L8.3 13L14.5 6.8" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>Free, No-Obligation Estimate</span>
        </div>

        <ProgressBar step={step} />

        <div className={styles.card}>
          {step === 0 && (
            <StepServiceArea
              inServiceArea={inServiceArea}
              setInServiceArea={setInServiceArea}
            />
          )}

          {step === 1 && (
            <StepJunkType
              junkType={junkType}
              setJunkType={setJunkType}
            />
          )}

          {step === 2 && (
            <StepInfo
              name={name}
              setName={setName}
              phoneDigits={phoneDigits}
              onPhoneKeyDown={handlePhoneKeyDown}
              onPhonePaste={handlePhonePaste}
              onPhoneChange={handlePhoneChange}
              details={details}
              setDetails={setDetails}
            />
          )}

          <div className={styles.nav}>
            {step > 0 ? (
              <button type="button" className={styles.backBtn} onClick={handleBack}>
                Back
              </button>
            ) : <span />}

            {step < STEPS.length - 1 ? (
              <button
                type="button"
                className={styles.nextBtn}
                onClick={handleNext}
                disabled={!canNext()}
              >
                Next
              </button>
            ) : (
              <button
                type="button"
                className={styles.nextBtn}
                onClick={handleSubmit}
                disabled={!submitEnabled}
              >
                Get Your Quote
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

function ProgressBar({ step }) {
  return (
    <div className={styles.progressBar} role="list" aria-label="Estimate progress">
      {STEPS.map((label, i) => {
        const state = i < step ? 'complete' : i === step ? 'current' : 'upcoming';
        return (
          <div className={styles.progressItem} key={label} role="listitem">
            <div className={styles.progressStepWrap}>
              <div className={`${styles.progressCircle} ${styles[state]}`}>
                {state === 'complete' ? (
                  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3.5 8.2L6.3 11L12.5 4.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  i + 1
                )}
                <span className={styles.srOnly}>
                  {label} — {state === 'complete' ? 'complete' : state === 'current' ? 'current step' : 'upcoming'}
                </span>
              </div>
              <span className={styles.progressLabel}>{label}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`${styles.progressLine} ${i < step ? styles.lineComplete : ''}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

function StepServiceArea({ inServiceArea, setInServiceArea }) {
  return (
    <div className={styles.step}>
      <h2 className={styles.stepTitle}>Are you within our service area?</h2>
      <p className={styles.stepHint}>We proudly serve {business.city}, CA.</p>

      <div className={styles.optionRow}>
        <button
          type="button"
          className={`${styles.optionCard} ${inServiceArea === true ? styles.optionSelected : ''}`}
          onClick={() => setInServiceArea(true)}
        >
          <div className={styles.wizardOptionTop}>
            <span className={`${styles.checkbox} ${inServiceArea === true ? styles.checkboxChecked : ''}`} aria-hidden="true">
              {inServiceArea === true ? '\u2713' : ''}
            </span>
            <span className={styles.optionLabel}>Yes</span>
          </div>
          <span className={styles.optionSublabel}>I'm within the service area</span>
        </button>

        <button
          type="button"
          className={`${styles.optionCard} ${inServiceArea === false ? styles.optionSelected : ''}`}
          onClick={() => setInServiceArea(false)}
        >
          <div className={styles.wizardOptionTop}>
            <span className={`${styles.checkbox} ${inServiceArea === false ? styles.checkboxChecked : ''}`} aria-hidden="true">
              {inServiceArea === false ? '\u2713' : ''}
            </span>
            <span className={styles.optionLabel}>No</span>
          </div>
          <span className={styles.optionSublabel}>I'm outside the service area</span>
        </button>
      </div>

      <div className={`${styles.tripFeeNotice} ${inServiceArea === false ? styles.tripFeeVisible : ''}`}>
        <p>
          No problem — we may still be able to help. A small distance fee may apply outside
          {' '}{business.city}. We'll confirm before any work begins.
        </p>
      </div>
    </div>
  );
}

function StepJunkType({ junkType, setJunkType }) {
  return (
    <div className={styles.step}>
      <h2 className={styles.stepTitle}>What type of junk removal do you need?</h2>
      <p className={styles.stepHint}>Pick the option that best describes your job.</p>

      <div className={styles.typeGrid}>
        {JUNK_TYPES.map((type) => (
          <button
            type="button"
            key={type.id}
            className={`${styles.typeCard} ${junkType === type.id ? styles.optionSelected : ''}`}
            onClick={() => setJunkType(type.id)}
          >
            <div className={styles.wizardOptionTop}>
              <span className={`${styles.checkbox} ${junkType === type.id ? styles.checkboxChecked : ''}`} aria-hidden="true">
                {junkType === type.id ? '\u2713' : ''}
              </span>
              <span className={styles.optionLabel}>{type.label}</span>
            </div>
            <span className={styles.optionSublabel}>{type.sublabel}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function StepInfo({
  name, setName, phoneDigits, onPhoneKeyDown, onPhonePaste, onPhoneChange, details, setDetails,
}) {
  return (
    <div className={styles.step}>
      <h2 className={styles.stepTitle}>Almost done — how can we reach you?</h2>
      <p className={styles.stepHint}>A dispatcher will confirm your free estimate.</p>

      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="est-name">Name</label>
        <input
          id="est-name"
          type="text"
          className={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          autoComplete="name"
        />
      </div>

      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="est-phone">Phone</label>
        <input
          id="est-phone"
          type="tel"
          inputMode="numeric"
          className={styles.input}
          value={formatPhone(phoneDigits)}
          onKeyDown={onPhoneKeyDown}
          onPaste={onPhonePaste}
          onChange={onPhoneChange}
          placeholder="(714) 555-0123"
          autoComplete="tel-national"
        />
      </div>

      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="est-details">Details (optional)</label>
        <textarea
          id="est-details"
          className={styles.textarea}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Tell us a bit about what needs to go..."
          rows={4}
        />
      </div>
    </div>
  );
}
