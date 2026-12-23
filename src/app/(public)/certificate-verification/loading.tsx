export default function Loading() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "120px 20px 80px",
      }}
    >
      <div style={{ width: "100%", maxWidth: "680px", textAlign: "center" }}>
        <div
          style={{
            width: "72px",
            height: "72px",
            borderRadius: "20px",
            background: "#F5F8F8",
            border: "1px solid rgba(42, 117, 123, 0.16)",
            margin: "0 auto 24px",
          }}
        />
        <div
          style={{
            height: "44px",
            maxWidth: "420px",
            margin: "0 auto 14px",
            borderRadius: "12px",
            background: "#F5F8F8",
          }}
        />
        <div
          style={{
            height: "20px",
            maxWidth: "360px",
            margin: "0 auto 36px",
            borderRadius: "8px",
            background: "#F5F8F8",
          }}
        />
        <div
          style={{
            height: "210px",
            borderRadius: "20px",
            background: "#F5F8F8",
            border: "1px solid rgba(42, 117, 123, 0.14)",
          }}
        />
      </div>
    </div>
  );
}
