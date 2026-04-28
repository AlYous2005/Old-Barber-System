const styles = {
  pageSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },

  formCard: {
    background: '#ffffff',
    borderRadius: '30px',
    padding: '24px',
    boxShadow: '0 12px 28px rgba(15,23,42,0.08)',
    border: '1px solid #edf1f3',
    overflow: 'hidden',
  },

  formHeader: {
    textAlign: 'center',
    marginBottom: '22px',
  },

  formTitleWrap: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '10px',
  },

  formTitleIcon: {
    width: '38px',
    height: '38px',
    borderRadius: '13px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #9a5a38 0%, #b8774a 100%)',
    color: '#ffffff',
    boxShadow: '0 10px 18px rgba(20,83,45,0.20)',
  },

  formTitle: {
    margin: 0,
    fontSize: '25px',
    fontWeight: 'bold',
    color: '#111827',
  },

  formSubtitle: {
    margin: 0,
    color: '#6b7280',
    fontSize: '14px',
    lineHeight: 1.7,
  },

  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '18px',
    alignItems: 'start',
  },

  fieldCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    minWidth: 0,
  },

  labelCentered: {
    textAlign: 'center',
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#374151',
    margin: 0,
  },

  controlWrap: {
    display: 'grid',
    gridTemplateColumns: '50px minmax(0, 1fr) 50px',
    gap: '10px',
    alignItems: 'stretch',
  },

  adjustButton: {
    border: 'none',
    borderRadius: '16px',
    background: 'linear-gradient(135deg, #9a5a38 0%, #b8774a 100%)',
    color: '#ffffff',
    cursor: 'pointer',
    minHeight: '54px',
    boxShadow: '0 10px 18px rgba(20,83,45,0.18)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  inputWrap: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    minWidth: 0,
    background: '#f9fbfa',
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

  formActions: {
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

  buttonContent: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    width: '100%',
    textAlign: 'center',
  },

  currentServicesBanner: {
    background: 'linear-gradient(135deg, #effcf3 0%, #dcfce7 100%)',
    border: '1px solid #b7efc5',
    borderRadius: '26px',
    padding: '18px 20px',
    boxShadow: '0 10px 20px rgba(34,197,94,0.08)',
  },

  currentServicesBannerInner: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },

  currentServicesBannerIcon: {
    width: '42px',
    height: '42px',
    minWidth: '42px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
    color: '#ffffff',
    boxShadow: '0 10px 18px rgba(22,163,74,0.20)',
  },

  currentServicesBannerTitle: {
    margin: 0,
    fontSize: '21px',
    fontWeight: 'bold',
    color: '#5c4030',
  },

  currentServicesBannerText: {
    margin: '6px 0 0 0',
    fontSize: '14px',
    color: '#166534',
    lineHeight: 1.7,
  },

  loadingBox: {
    textAlign: 'center',
    padding: '24px',
    borderRadius: '22px',
    background: '#f8fafc',
    color: '#475569',
    border: '1px dashed #dbe3ea',
  },

  emptyState: {
    textAlign: 'center',
    padding: '26px',
    borderRadius: '24px',
    background: '#f9fafb',
    color: '#6b7280',
    border: '1px dashed #dbe3ea',
  },

  servicesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
    gap: '16px',
  },

  serviceCard: {
    background: '#ffffff',
    border: '1px solid #e9eff0',
    borderRadius: '26px',
    padding: '18px',
    boxShadow: '0 10px 20px rgba(15,23,42,0.05)',
  },

  serviceCardTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    marginBottom: '14px',
  },

  serviceTitleWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    minWidth: 0,
  },

  serviceTitleIcon: {
    width: '42px',
    height: '42px',
    minWidth: '42px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#eef7f1',
    color: '#5c4030',
    border: '1px solid #dcefe2',
  },

  serviceName: {
    margin: 0,
    fontSize: '19px',
    fontWeight: 'bold',
    color: '#111827',
    wordBreak: 'break-word',
  },

  metaRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
    marginBottom: '16px',
  },

  metaBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '9px 12px',
    borderRadius: '999px',
    background: '#f4f8f5',
    color: '#5c4030',
    border: '1px solid #dcefe2',
    fontSize: '13px',
    fontWeight: 'bold',
  },

  priceBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '9px 12px',
    borderRadius: '999px',
    background: '#eefbf2',
    color: '#15803d',
    border: '1px solid #bbf7d0',
    fontSize: '13px',
    fontWeight: 'bold',
  },

  cardActions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
  },

  cardActionsCompact: {
    flexDirection: 'column',
    alignItems: 'stretch',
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

  viewButton: {
    border: 'none',
    borderRadius: '15px',
    padding: '12px 14px',
    background: 'linear-gradient(135deg, #0f766e 0%, #0f766e 100%)',
    color: '#ffffff',
    fontSize: '13px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 10px 18px rgba(15,118,110,0.18)',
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
    maxWidth: '560px',
    background: '#ffffff',
    borderRadius: '28px',
    padding: '24px',
    boxShadow: '0 24px 50px rgba(15,23,42,0.20)',
    border: '1px solid #edf1f3',
  },

  confirmTop: {
    textAlign: 'center',
    marginBottom: '18px',
  },

  confirmTitle: {
    margin: 0,
    fontSize: '23px',
    fontWeight: 'bold',
    color: '#111827',
  },

  confirmMessage: {
    margin: '10px 0 0 0',
    fontSize: '15px',
    color: '#4b5563',
    lineHeight: 1.8,
  },

  forceDeleteHint: {
    background: '#fff7ed',
    border: '1px solid #fed7aa',
    color: '#9a3412',
    borderRadius: '18px',
    padding: '12px 14px',
    marginBottom: '16px',
    fontSize: '14px',
    textAlign: 'center',
    lineHeight: 1.7,
  },

  confirmActions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
};

export default styles;