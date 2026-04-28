const styles = {
  sectionCard: {
    backgroundColor: "#ffffff",
    borderRadius: "28px",
    padding: "26px",
    boxShadow: "0 12px 28px rgba(0,0,0,0.08)",
  },

  headerRow: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "20px",
  },

  titleWrap: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    backgroundColor: "#f3fbf6",
    border: "1px solid #d8ede0",
    borderRadius: "16px",
    padding: "10px 16px",
  },

  titleIconWrap: {
    width: "36px",
    height: "36px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #9a5a38 0%, #b8774a 100%)",
    color: "#ffffff",
  },

  sectionTitle: {
    margin: 0,
    fontSize: "24px",
    fontWeight: "bold",
    color: "#111827",
  },

  infoText: {
    textAlign: "center",
    padding: "20px",
    borderRadius: "20px",
    background: "#f8fafc",
    color: "#475569",
  },

  emptyState: {
    textAlign: "center",
    padding: "22px",
    borderRadius: "20px",
    background: "#f9fafb",
    border: "1px dashed #dbe3ea",
    color: "#6b7280",
    fontSize: "15px",
  },

  introCard: {
    background: "linear-gradient(180deg, #fbfffc 0%, #f5fbf7 100%)",
    border: "1px solid #e3efe7",
    borderRadius: "24px",
    padding: "18px",
    marginBottom: "18px",
  },

  introCardContent: {
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
  },

  introIconWrap: {
    width: "40px",
    height: "40px",
    minWidth: "40px",
    borderRadius: "14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)",
    color: "#ffffff",
    boxShadow: "0 10px 18px rgba(22,163,74,0.18)",
  },

  introTextWrap: {
    minWidth: 0,
  },

  introTitle: {
    margin: 0,
    fontSize: "21px",
    fontWeight: "bold",
    color: "#5c4030",
  },

  introText: {
    margin: "6px 0 0 0",
    fontSize: "14px",
    color: "#4b5563",
    lineHeight: 1.7,
  },

  settingsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "16px",
  },

  settingCard: {
    background: "#ffffff",
    borderRadius: "24px",
    padding: "18px",
    border: "1px solid #edf1f3",
    boxShadow: "0 8px 18px rgba(15,23,42,0.05)",
  },

  settingHeader: {
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
    marginBottom: "16px",
  },

  settingIconWrap: {
    width: "42px",
    height: "42px",
    minWidth: "42px",
    borderRadius: "14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#eef7f1",
    color: "#5c4030",
    border: "1px solid #dcefe2",
  },

  settingHeaderText: {
    minWidth: 0,
  },

  settingTitle: {
    margin: 0,
    fontSize: "18px",
    fontWeight: "bold",
    color: "#111827",
  },

  settingSubTitle: {
    margin: "6px 0 0 0",
    fontSize: "13px",
    color: "#6b7280",
    lineHeight: 1.7,
  },

  inputWrap: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    background: "#f9fbfa",
    border: "1px solid #e4ece7",
    borderRadius: "18px",
    minHeight: "56px",
    overflow: "hidden",
  },

  inputField: {
    flex: 1,
    minWidth: 0,
    border: "none",
    outline: "none",
    background: "transparent",
    padding: "0 16px",
    fontSize: "16px",
    color: "#111827",
    fontFamily: "inherit",
    textAlign: "center",
  },

  inputSuffix: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: "78px",
    height: "56px",
    background: "#eef7f1",
    color: "#5c4030",
    borderLeft: "1px solid #dcefe2",
    fontSize: "13px",
    fontWeight: "bold",
    padding: "0 12px",
    boxSizing: "border-box",
  },

  actionsRow: {
    display: "flex",
    justifyContent: "center",
    gap: "12px",
    marginTop: "20px",
    flexWrap: "wrap",
  },

  actionsRowMobile: {
    flexDirection: "column",
    alignItems: "stretch",
  },

  primaryButton: {
    border: "none",
    borderRadius: "16px",
    padding: "13px 18px",
    background: "linear-gradient(135deg, #9a5a38 0%, #b8774a 100%)",
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 12px 20px rgba(20,83,45,0.18)",
    minHeight: "48px",
  },

  dangerButton: {
    border: "none",
    borderRadius: "16px",
    padding: "13px 18px",
    background: "linear-gradient(135deg, #c9544a 0%, #a8423a 100%)",
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 12px 20px rgba(140,56,48,0.20)",
    minHeight: "48px",
  },

  secondaryButton: {
    border: "1px solid #e5ebe7",
    borderRadius: "16px",
    padding: "13px 18px",
    background: "#ffffff",
    color: "#1f2937",
    fontSize: "14px",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 8px 16px rgba(15,23,42,0.05)",
    minHeight: "48px",
  },

  fullWidthButton: {
    width: "100%",
  },

  buttonContent: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    width: "100%",
    textAlign: "center",
  },
};

export default styles;