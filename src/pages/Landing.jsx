import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "linear-gradient(135deg, #d1fae5, #ecfeff, #f0fdf4)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "100px",
      }}
    >
      {/* Heading */}
      <h1
        style={{
          fontSize: "48px",
          fontWeight: "700",
          color: "#065f46",
          marginBottom: "60px",
          animation: "fadeDown 1s ease forwards",
        }}
      >
        🌱 Welcome to Plant Disease Predictor
      </h1>

      {/* Cards */}
      <div
        style={{
          display: "flex",
          gap: "40px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {/* Predict Card */}
        <div
          onClick={() => navigate("/predict")}
          style={{
            width: "280px",
            padding: "30px",
            background: "#ecfdf5",
            borderRadius: "20px",
            boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
            cursor: "pointer",
            animation: "slideLeft 1s ease forwards",
          }}
        >
          <h2 style={{ fontSize: "24px", color: "#047857" }}>
            🌿 Predict Disease
          </h2>
          <p style={{ marginTop: "12px", color: "#065f46" }}>
            Upload plant leaf image and get instant disease prediction.
          </p>
        </div>

        {/* Profile Card */}
        <div
          onClick={() => navigate("/profile")}
          style={{
            width: "280px",
            padding: "30px",
            background: "#f0fdfa",
            borderRadius: "20px",
            boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
            cursor: "pointer",
            animation: "slideRight 1s ease forwards",
          }}
        >
          <h2 style={{ fontSize: "24px", color: "#0f766e" }}>
            👤 Your Profile
          </h2>
          <p style={{ marginTop: "12px", color: "#134e4a" }}>
            View your prediction history and profile details.
          </p>
        </div>
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes fadeDown {
            from { opacity: 0; transform: translateY(-40px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @keyframes slideLeft {
            from { opacity: 0; transform: translateX(-80px); }
            to { opacity: 1; transform: translateX(0); }
          }

          @keyframes slideRight {
            from { opacity: 0; transform: translateX(80px); }
            to { opacity: 1; transform: translateX(0); }
          }
        `}
      </style>
    </div>
  );
}
