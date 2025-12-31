import { useState } from "react";
import jsPDF from "jspdf";

export default function Predict() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const decodeHTML = (text = "") => {
  const txt = document.createElement("textarea");
  txt.innerHTML = text;
  return txt.value;
};
const formatText = (text) =>
  text?.replace(/___/g, " → ").replace(/_/g, " ");

const severityColor = (sev) => {
  if (sev === "Low") return "#dcfce7";
  if (sev === "Medium") return "#fef9c3";
  if (sev === "High") return "#fee2e2";
  return "#e5e7eb";
};


  const handlePredict = async () => {
  if (!image) return;

  setLoading(true);
  setError("");
  setResult(null);

  try {
    const formData = new FormData();
    formData.append("file", image);

 const token = localStorage.getItem("token");
 console.log("TOKEN FROM LOCALSTORAGE 👉", token);

 const res = await fetch("http://127.0.0.1:8000/predict", {
  method: "POST",
  headers: {
    "Authorization": `Bearer ${token}`,
  },
  body: formData, // image wala FormData
});

    if (!res.ok) throw new Error("Request failed");

    const data = await res.json();
    setResult(data);
  } catch {
    setError("Unable to get prediction. Please try again.");
  } finally {
    setLoading(false);
  }
};

 const downloadPDF = () => {
  const doc = new jsPDF("p", "mm", "a4");

  let y = 20;

  doc.setFont("Times", "Normal");

  doc.setFontSize(18);
  doc.text("Plant Disease Prediction Report", 20, y);
  y += 12;

  doc.setFontSize(12);

  // ✅ DECODE TEXT HERE
  const disease = decodeHTML(result.prediction);
  const description = decodeHTML(result.details?.description || "");

  doc.text(`Disease: ${disease}`, 20, y);
  y += 8;

  doc.text(`Confidence: ${result.confidence}%`, 20, y);
  y += 8;

  doc.text(`Severity: ${result.details?.severity}`, 20, y);
  y += 12;

  doc.text("Description:", 20, y);
  y += 8;

  doc.text(description, 20, y, { maxWidth: 170 });

  doc.save("Plant_Disease_Report.pdf");
};



  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg,#ecfeff,#f0fdf4)",
      padding: 40
    }}>
      <div style={{
        maxWidth: 750,
        margin: "auto",
        background: "#fff",
        padding: 40,
        borderRadius: 24,
        boxShadow: "0 25px 50px rgba(0,0,0,0.15)"
      }}>
        <h1 style={{ textAlign: "center", color: "#065f46" }}>
          🌿 Plant Disease Predictor
        </h1>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files[0];
            setImage(file);
            setPreview(URL.createObjectURL(file));
            setResult(null);
          }}
        />

        {preview && (
          <img
            src={preview}
            alt="preview"
            style={{ width: "100%", marginTop: 20, borderRadius: 16 }}
          />
        )}

        <button
          onClick={handlePredict}
          disabled={!image || loading}
          style={{
            marginTop: 20,
            width: "100%",
            padding: 14,
            borderRadius: 14,
            background: "#34d399",
            border: "none",
            fontSize: 18
          }}
        >
          {loading ? "Predicting..." : "Predict Disease"}
        </button>

        {error && <p style={{ color: "red" }}>{error}</p>}

        {result && (
          <>
            {/* 🔥 Prediction */}
            <div style={{
              marginTop: 30,
              padding: 20,
              borderRadius: 16,
              background: "#dcfce7",
              textAlign: "center"
            }}>
              <h2>🧠 Predicted Disease</h2>
              <p style={{ fontSize: 20, fontWeight: "bold" }}>
                {formatText(result.prediction)}
              </p>
            </div>

            {/* 📊 Confidence */}
            <div style={{ marginTop: 20 }}>
              <strong>Confidence</strong>
              <div style={{
                height: 12,
                background: "#e5e7eb",
                borderRadius: 8
              }}>
                <div style={{
                  width: `${result.confidence}%`,
                  height: "100%",
                  background: "#22c55e",
                  borderRadius: 8
                }} />
              </div>
              <p>{result.confidence}%</p>
            </div>

            {/* 🌈 Severity */}
            <div style={{
              marginTop: 20,
              padding: 16,
              borderRadius: 14,
              background: severityColor(result.details?.severity)
            }}>
              <strong>Severity:</strong> {result.details?.severity}
            </div>

            {/* 📄 Description */}
            <div style={{
              marginTop: 20,
              padding: 20,
              borderRadius: 16,
              background: "#ecfeff"
            }}>
              <h3>📄 Description</h3>
              <p>{result.details?.description}</p>
            </div>

            {/* 🦠 Causes */}
            <div style={{
              marginTop: 20,
              padding: 20,
              borderRadius: 16,
              background: "#fff7ed"
            }}>
              <h3>🦠 Causes</h3>
              <ul>
                {result.details?.causes?.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>

            {/* 🛡 Prevention */}
            <div style={{
              marginTop: 20,
              padding: 20,
              borderRadius: 16,
              background: "#f0fdf4"
            }}>
              <h3>🛡 Prevention</h3>
              <ul>
                {result.details?.prevention?.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>

            {/* 💊 Cure */}
            <div style={{
              marginTop: 20,
              padding: 20,
              borderRadius: 16,
              background: "#eef2ff"
            }}>
              <h3>💊 Cure</h3>
              <ul>
                {result.details?.cure?.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>

            {/* 📄 PDF */}
            <button
              onClick={downloadPDF}
              style={{
                marginTop: 30,
                width: "100%",
                padding: 14,
                borderRadius: 14,
                background: "#4f46e5",
                color: "#fff",
                border: "none",
                fontSize: 16
              }}
            >
              📄 Download PDF Report
            </button>
          </>
        )}
      </div>
    </div>
  );
}












