const styles = {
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

  daysGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '16px',
  },

  dayCard: {
    background: '#ffffff',
    borderRadius: '24px',
    padding: '18px',
    border: '1px solid #edf1f3',
  },

  dayCardTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '16px',
    flexWrap: 'wrap',
  },

  dayHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },

  dayIconWrap: {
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

  dayName: {
    margin: 0,
    fontSize: '19px',
    fontWeight: 'bold',
    color: '#111827',
  },

  openBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '7px',
    padding: '8px 12px',
    borderRadius: '999px',
    background: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)',
    color: '#166534',
    border: '1px solid #86efac',
    fontSize: '13px',
    fontWeight: 'bold',
  },

  closedBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '7px',
    padding: '8px 12px',
    borderRadius: '999px',
    background: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)',
    color: '#991b1b',
    border: '1px solid #fca5a5',
    fontSize: '13px',
    fontWeight: 'bold',
  },

  dayContent: {
    marginBottom: '16px',
  },

  hoursInfoBox: {
    background: 'linear-gradient(180deg, #fbfffc 0%, #f5fbf7 100%)',
    border: '1px solid #e3efe7',
    borderRadius: '18px',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },

  hoursRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
  },

  hoursLabel: {
    fontSize: '14px',
    color: '#4b5563',
    fontWeight: 'bold',
  },

  hoursValue: {
    fontSize: '16px',
    color: '#111827',
    fontWeight: 'bold',
  },

  hoursDivider: {
    height: '1px',
    background: 'linear-gradient(90deg, transparent, #dcefe2, transparent)',
  },

  closedInfoBox: {
    background: 'linear-gradient(180deg, #fff7f7 0%, #fef2f2 100%)',
    border: '1px solid #f8d3d3',
    borderRadius: '18px',
    padding: '18px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    textAlign: 'center',
  },

  closedInfoIcon: {
    width: '42px',
    height: '42px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#fee2e2',
    color: '#b91c1c',
    border: '1px solid #fecaca',
  },

  closedText: {
    margin: 0,
    fontSize: '15px',
    fontWeight: 'bold',
    color: '#991b1b',
  },

  cardActions: {
    display: 'flex',
    justifyContent: 'center',
  },

  editButton: {
    border: 'none',
    borderRadius: '15px',
    padding: '12px 16px',
    background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
    color: '#ffffff',
    fontSize: '13px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 10px 18px rgba(37,99,235,0.18)',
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
    maxWidth: '620px',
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
    gap: '12px',
  },

  modalTitleIcon: {
    width: '40px',
    height: '40px',
    minWidth: '40px',
    borderRadius: '14px',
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

  modalSubtitle: {
    margin: '6px 0 0 0',
    fontSize: '14px',
    color: '#6b7280',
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
    gap: '18px',
  },

  toggleCard: {
    background: 'linear-gradient(180deg, #fbfffc 0%, #f5fbf7 100%)',
    border: '1px solid #e3efe7',
    borderRadius: '22px',
    padding: '18px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '14px',
    flexWrap: 'wrap',
  },

  toggleTextWrap: {
  textAlign: 'center',
  width: '100%',
},

  toggleTitle: {
    margin: 0,
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#111827',
  },

  toggleSubTitle: {
    margin: '6px 0 0 0',
    fontSize: '14px',
    color: '#6b7280',
    lineHeight: 1.7,
  },

  openToggle: {
    border: 'none',
    borderRadius: '15px',
    padding: '12px 16px',
    background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
    color: '#ffffff',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 10px 18px rgba(22,163,74,0.18)',
    minHeight: '46px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
  },

  closedToggle: {
    border: 'none',
    borderRadius: '15px',
    padding: '12px 16px',
    background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
    color: '#ffffff',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 10px 18px rgba(239,68,68,0.18)',
    minHeight: '46px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
  },

  timeGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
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

  closedHintBox: {
    background: 'linear-gradient(180deg, #fff7f7 0%, #fef2f2 100%)',
    border: '1px solid #f8d3d3',
    borderRadius: '20px',
    padding: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },

  closedHintIcon: {
    width: '40px',
    height: '40px',
    minWidth: '40px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#fee2e2',
    color: '#b91c1c',
    border: '1px solid #fecaca',
  },

  closedHintText: {
    margin: 0,
    fontSize: '14px',
    color: '#991b1b',
    lineHeight: 1.7,
  },

  modalActions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    justifyContent: 'center',
    marginTop: '22px',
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
  toggleLeftSection: {
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  minWidth: 0,
  flex: 1,
  alignItems: 'center',
  textAlign: 'center',
},

currentStatusRow: {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '10px',
  flexWrap: 'wrap',
  width: '100%',
},

openBadgeLarge: {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '7px',
  padding: '9px 14px',
  borderRadius: '999px',
  background: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)',
  color: '#166534',
  border: '1px solid #86efac',
  fontSize: '13px',
  fontWeight: 'bold',
},

closedBadgeLarge: {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '7px',
  padding: '9px 14px',
  borderRadius: '999px',
  background: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)',
  color: '#991b1b',
  border: '1px solid #fca5a5',
  fontSize: '13px',
  fontWeight: 'bold',
},

toggleCardMobile: {
  flexDirection: 'column',
  alignItems: 'stretch',
},

toggleLeftSectionMobile: {
  width: '100%',
},

currentStatusRowMobile: {
  flexDirection: 'column',
  alignItems: 'center',
  gap: '8px',
},

statusToggleMobile: {
  width: '100%',
  justifyContent: 'center',
},

modalCardMobile: {
  maxWidth: '100%',
  padding: '16px',
  borderRadius: '22px',
},

modalActionsMobile: {
  flexDirection: 'column',
  alignItems: 'stretch',
},
};

export default styles;