const styles = {
  pageSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },

  filterBanner: {
    background: 'linear-gradient(135deg, #effcf3 0%, #dcfce7 100%)',
    border: '1px solid #b7efc5',
    borderRadius: '24px',
    padding: '16px 18px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '14px',
    flexWrap: 'wrap',
    boxShadow: '0 10px 20px rgba(34,197,94,0.08)',
  },

  filterBannerContent: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    minWidth: 0,
  },

  filterBannerIcon: {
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

  filterBannerTextWrap: {
    minWidth: 0,
  },

  filterBannerTitle: {
    margin: 0,
    fontSize: '19px',
    fontWeight: 'bold',
    color: '#5c4030',
  },

  filterBannerText: {
    margin: '6px 0 0 0',
    fontSize: '14px',
    color: '#166534',
    lineHeight: 1.7,
    wordBreak: 'break-word',
  },

  clearFilterButton: {
    border: 'none',
    borderRadius: '15px',
    padding: '12px 16px',
    background: '#ffffff',
    color: '#5c4030',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 10px 18px rgba(15,23,42,0.06)',
    borderColor: '#d8eadc',
  },

  clearFilterButtonContent: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
  },

  sectionIntro: {
    background: '#ffffff',
    border: '1px solid #ecf0f2',
    borderRadius: '26px',
    padding: '18px 20px',
    boxShadow: '0 10px 20px rgba(15,23,42,0.05)',
  },

  sectionIntroItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },

  sectionIntroIcon: {
    width: '42px',
    height: '42px',
    minWidth: '42px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #9a5a38 0%, #b8774a 100%)',
    color: '#ffffff',
    boxShadow: '0 10px 18px rgba(20,83,45,0.16)',
  },

  sectionIntroTitle: {
    margin: 0,
    fontSize: '22px',
    fontWeight: 'bold',
    color: '#111827',
  },

  sectionIntroText: {
    margin: '6px 0 0 0',
    fontSize: '14px',
    color: '#6b7280',
    lineHeight: 1.7,
  },

  appointmentsSubnavWrap: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '18px',
  },

  appointmentsSubnav: {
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

  appointmentsSubnavButton: {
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
    maxWidth: '300px',
    transition:
      'background 0.45s cubic-bezier(0.22, 1, 0.36, 1), color 0.4s ease, box-shadow 0.45s ease, transform 0.15s ease, opacity 0.35s ease',
  },

  appointmentsSubnavButtonActive: {
    background: 'linear-gradient(135deg, #9a5a38 0%, #b8774a 100%)',
    color: '#ffffff',
    boxShadow: '0 10px 20px rgba(154,90,56,0.22)',
  },

  appointmentsSubnavButtonIdle: {
    background: '#ffffff',
    color: '#475569',
    boxShadow: '0 4px 12px rgba(15,23,42,0.06)',
  },

  listTabContentShell: {
    position: 'relative',
    minHeight: 0,
  },

  sectionStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },

  loadingBlock: {
    textAlign: 'center',
    padding: '22px',
    borderRadius: '22px',
    background: '#f8fafc',
    color: '#475569',
    border: '1px dashed #dbe3ea',
  },
};

export default styles;