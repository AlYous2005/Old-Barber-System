const styles = {
  availabilitySubnavWrap: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '22px',
  },

  availabilitySubnav: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
    padding: '6px',
    borderRadius: '20px',
    background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
    border: '1px solid #e2e8f0',
    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.8)',
    maxWidth: '100%',
    justifyContent: 'center',
  },

  availabilitySubnavButton: {
    border: 'none',
    borderRadius: '14px',
    padding: '12px 18px',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer',
    fontFamily: 'inherit',
    minHeight: '46px',
    flex: '1 1 auto',
    minWidth: '140px',
    maxWidth: '280px',
    transition:
      'background 0.45s cubic-bezier(0.22, 1, 0.36, 1), color 0.4s ease, box-shadow 0.45s ease, transform 0.15s ease, opacity 0.35s ease',
  },

  availabilitySubnavButtonActive: {
    background: 'linear-gradient(135deg, #9a5a38 0%, #b8774a 100%)',
    color: '#ffffff',
    boxShadow: '0 10px 20px rgba(154,90,56,0.22)',
  },

  availabilitySubnavButtonIdle: {
    background: '#ffffff',
    color: '#475569',
    boxShadow: '0 4px 12px rgba(15,23,42,0.06)',
  },

  tabContentShell: {
    position: 'relative',
    minHeight: '0',
  },

  timeBlockModePanel: {
    position: 'relative',
    minHeight: 0,
    display: 'grid',
    gap: '16px',
  },

  sectionSubtitle: {
    margin: '10px 0 0 0',
    fontSize: '14px',
    color: '#64748b',
    lineHeight: 1.75,
    textAlign: 'center',
    maxWidth: '520px',
  },

  badgeRow: {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '8px',
    marginBottom: '10px',
  },

  typeBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '5px 12px',
    borderRadius: '999px',
    fontSize: '12px',
    fontWeight: 'bold',
    letterSpacing: '0.01em',
  },

  badgeRecurring: {
    background: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
    color: '#047857',
    border: '1px solid #a7f3d0',
  },

  badgeSpecific: {
    background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
    color: '#1d4ed8',
    border: '1px solid #bfdbfe',
  },

  timeBlockMeta: {
    margin: 0,
    fontSize: '17px',
    fontWeight: 'bold',
    color: '#0f172a',
    textAlign: 'center',
    lineHeight: 1.6,
  },

  timeBlockHint: {
    margin: '8px 0 0 0',
    fontSize: '13px',
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 1.65,
  },

  modeSwitchRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
    justifyContent: 'center',
    marginBottom: '16px',
  },

  modeChip: {
    border: '1px solid #e2e8f0',
    borderRadius: '999px',
    padding: '10px 16px',
    fontSize: '13px',
    fontWeight: 'bold',
    cursor: 'pointer',
    fontFamily: 'inherit',
    background: '#ffffff',
    color: '#475569',
    transition:
      'background 0.45s cubic-bezier(0.22, 1, 0.36, 1), color 0.4s ease, border-color 0.4s ease, box-shadow 0.45s ease, transform 0.12s ease',
  },

  modeChipActive: {
    borderColor: '#c4b5a0',
    background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
    color: '#92400e',
    boxShadow: '0 6px 14px rgba(146,64,14,0.12)',
  },

  sectionCard: {
    backgroundColor: '#ffffff',
    borderRadius: '28px',
    padding: '26px',
    boxShadow: '0 12px 28px rgba(0,0,0,0.08)',
  },

  headerRow: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '20px',
  },

  titleWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    backgroundColor: '#f3fbf6',
    border: '1px solid #d8ede0',
    borderRadius: '16px',
    padding: '10px 16px',
  },

  titleIconWrap: {
    width: '36px',
    height: '36px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #9a5a38 0%, #b8774a 100%)',
    color: '#ffffff',
  },

  sectionTitle: {
    margin: 0,
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#111827',
  },

  addCard: {
    background: 'linear-gradient(180deg, #fbfffc 0%, #f5fbf7 100%)',
    border: '1px solid #e3efe7',
    borderRadius: '26px',
    padding: '20px',
    marginBottom: '20px',
    boxShadow: '0 10px 22px rgba(15,23,42,0.04)',
  },

  addCardHeader: {
    marginBottom: '18px',
  },

  addCardTitleWrap: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
  },

  addCardIcon: {
    width: '40px',
    height: '40px',
    minWidth: '40px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
    color: '#ffffff',
    boxShadow: '0 10px 18px rgba(22,163,74,0.18)',
  },

  addCardTitle: {
    margin: 0,
    fontSize: '22px',
    fontWeight: 'bold',
    color: '#5c4030',
  },

  addCardSubtitle: {
    margin: '6px 0 0 0',
    fontSize: '14px',
    color: '#4b5563',
    lineHeight: 1.7,
  },

  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '16px',
  },

  fieldCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    minWidth: 0,
  },

  label: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#374151',
    margin: 0,
    textAlign: 'center',
  },

  inputWrap: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    minWidth: 0,
    background: '#ffffff',
    border: '1px solid #e4ece7',
    borderRadius: '18px',
    minHeight: '54px',
    boxSizing: 'border-box',
    width: '100%',
  },

  inputIcon: {
    width: '42px',
    minWidth: '42px',
    height: '42px',
    marginRight: '8px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#eef7f1',
    color: '#5c4030',
    border: '1px solid #dcefe2',
  },

  input: {
    flex: 1,
    minWidth: 0,
    border: 'none',
    outline: 'none',
    background: 'transparent',
    padding: '0 14px',
    fontSize: '15px',
    color: '#111827',
    fontFamily: 'inherit',
  },

  addActions: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '12px',
    marginTop: '18px',
  },

  primaryButton: {
    border: 'none',
    borderRadius: '16px',
    padding: '13px 18px',
    background: 'linear-gradient(135deg, #9a5a38 0%, #b8774a 100%)',
    color: '#ffffff',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 12px 20px rgba(20,83,45,0.18)',
    minHeight: '48px',
  },

  secondaryButton: {
    border: '1px solid #e5ebe7',
    borderRadius: '16px',
    padding: '13px 18px',
    background: '#ffffff',
    color: '#1f2937',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 8px 16px rgba(15,23,42,0.05)',
    minHeight: '48px',
  },

  editButton: {
    border: 'none',
    borderRadius: '15px',
    padding: '12px 14px',
    background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
    color: '#ffffff',
    fontSize: '13px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 10px 18px rgba(37,99,235,0.18)',
    minHeight: '46px',
  },

  deleteButton: {
    border: 'none',
    borderRadius: '15px',
    padding: '12px 14px',
    background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
    color: '#ffffff',
    fontSize: '13px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 10px 18px rgba(239,68,68,0.18)',
    minHeight: '46px',
  },

  buttonContent: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    width: '100%',
    textAlign: 'center',
  },

  infoText: {
    textAlign: 'center',
    padding: '20px',
    borderRadius: '20px',
    background: '#f8fafc',
    color: '#475569',
  },

  emptyState: {
    textAlign: 'center',
    padding: '22px',
    borderRadius: '20px',
    background: '#f9fafb',
    border: '1px dashed #dbe3ea',
    color: '#6b7280',
    fontSize: '15px',
  },

  closuresList: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '16px',
  },

  closureCard: {
    background: '#ffffff',
    borderRadius: '24px',
    padding: '18px',
    border: '1px solid #edf1f3',
  },

  closureInfo: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: '12px',
    marginBottom: '16px',
  },

  cardTop: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },

  cardIconWrap: {
    width: '40px',
    height: '40px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#eef7f1',
    color: '#5c4030',
    border: '1px solid #dcefe2',
  },

  closureDate: {
    margin: 0,
    fontSize: '19px',
    fontWeight: 'bold',
    color: '#111827',
    wordBreak: 'break-word',
  },

  closureReason: {
    margin: 0,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    background: '#f8fafc',
    border: '1px solid #e2e8f0',
    color: '#475569',
    borderRadius: '999px',
    padding: '10px 14px',
    fontSize: '13px',
    fontWeight: 'bold',
    lineHeight: 1.6,
    flexWrap: 'wrap',
  },

  reasonIconWrap: {
    width: '24px',
    height: '24px',
    borderRadius: '999px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#eef2ff',
    color: '#4f46e5',
    flexShrink: 0,
  },

  cardActions: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },

  modalOverlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(15,23,42,0.38)',
    backdropFilter: 'blur(6px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '16px',
    zIndex: 2000,
  },

  modalCard: {
    width: '100%',
    maxWidth: '560px',
    background: '#ffffff',
    borderRadius: '28px',
    padding: '22px',
    boxShadow: '0 24px 50px rgba(15,23,42,0.20)',
    border: '1px solid #edf1f3',
  },

  modalHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    marginBottom: '18px',
  },

  modalTitleWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },

  modalTitleIcon: {
    width: '38px',
    height: '38px',
    borderRadius: '13px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#eef7f1',
    color: '#5c4030',
    border: '1px solid #dcefe2',
  },

  modalTitle: {
    margin: 0,
    fontSize: '22px',
    fontWeight: 'bold',
    color: '#111827',
  },

  modalCloseButton: {
    width: '42px',
    height: '42px',
    borderRadius: '14px',
    border: '1px solid #e7ece9',
    background: '#ffffff',
    color: '#374151',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  modalBody: {
    display: 'grid',
    gap: '16px',
  },

  modalActions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    justifyContent: 'center',
    marginTop: '22px',
  },

  confirmCard: {
    width: '100%',
    maxWidth: '500px',
    background: '#ffffff',
    borderRadius: '28px',
    padding: '24px',
    boxShadow: '0 24px 50px rgba(15,23,42,0.20)',
    border: '1px solid #edf1f3',
  },

  confirmTitle: {
    margin: 0,
    fontSize: '22px',
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
  },

  confirmMessage: {
    margin: '12px 0 0 0',
    fontSize: '15px',
    color: '#4b5563',
    lineHeight: 1.8,
    textAlign: 'center',
  },

  confirmActions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginTop: '20px',
  },
};

export default styles;