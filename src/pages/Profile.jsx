// export default function Profile() {
//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "linear-gradient(135deg, #ecfeff, #f0fdf4)",
//         padding: "40px",
//       }}
//     >
//       <h1
//         style={{
//           fontSize: "36px",
//           fontWeight: "700",
//           color: "#065f46",
//           marginBottom: "30px",
//         }}
//       >
//         👤 Your Profile
//       </h1>

//       {/* User Info Card */}
//       <div
//         style={{
//           background: "#ffffff",
//           borderRadius: "20px",
//           padding: "24px",
//           boxShadow: "0 15px 30px rgba(0,0,0,0.12)",
//           maxWidth: "500px",
//           marginBottom: "40px",
//         }}
//       >
//         <h2 style={{ color: "#047857", fontSize: "22px" }}>
//           User Information
//         </h2>

//         <p style={{ marginTop: "10px", color: "#065f46" }}>
//           <strong>Name:</strong> Demo User
//         </p>
//         <p style={{ marginTop: "6px", color: "#065f46" }}>
//           <strong>Email:</strong> demo@plantai.com
//         </p>
//       </div>

//       {/* Prediction History */}
//       <div>
//         <h2
//           style={{
//             fontSize: "24px",
//             color: "#065f46",
//             marginBottom: "20px",
//           }}
//         >
//           🌱 Prediction History
//         </h2>

//         <div
//           style={{
//             background: "#ffffff",
//             borderRadius: "18px",
//             padding: "20px",
//             boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
//             maxWidth: "700px",
//           }}
//         >
//           <p style={{ color: "#047857" }}>
//             No predictions yet.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }
// import { useEffect, useState } from "react";

// export default function Profile() {
//   const [history, setHistory] = useState([]);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchHistory = async () => {
//       try {
//         const token = localStorage.getItem("token");

//         const res = await fetch("http://127.0.0.1:8000/history", {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         if (!res.ok) {
//           throw new Error("Failed to fetch history");
//         }

//         const data = await res.json();
//         setHistory(data);
//       } catch (err) {
//         setError("Unable to load prediction history");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchHistory();
//   }, []);

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "linear-gradient(135deg, #ecfeff, #f0fdf4)",
//         padding: "40px",
//       }}
//     >
//       <h1
//         style={{
//           fontSize: "36px",
//           fontWeight: "700",
//           color: "#065f46",
//           marginBottom: "30px",
//         }}
//       >
//         👤 Your Profile
//       </h1>

//       {/* User Info Card (next step me dynamic banega) */}
//       <div
//         style={{
//           background: "#ffffff",
//           borderRadius: "20px",
//           padding: "24px",
//           boxShadow: "0 15px 30px rgba(0,0,0,0.12)",
//           maxWidth: "500px",
//           marginBottom: "40px",
//         }}
//       >
//         <h2 style={{ color: "#047857", fontSize: "22px" }}>
//           User Information
//         </h2>

//         <p style={{ marginTop: "10px", color: "#065f46" }}>
//           <strong>Name:</strong> Logged In User
//         </p>
//         <p style={{ marginTop: "6px", color: "#065f46" }}>
//           <strong>Email:</strong> (will fetch next step)
//         </p>
//       </div>

//       {/* Prediction History */}
//       <div>
//         <h2
//           style={{
//             fontSize: "24px",
//             color: "#065f46",
//             marginBottom: "20px",
//           }}
//         >
//           🌱 Prediction History
//         </h2>

//         <div
//           style={{
//             background: "#ffffff",
//             borderRadius: "18px",
//             padding: "20px",
//             boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
//             maxWidth: "700px",
//           }}
//         >
//           {loading && <p>Loading history...</p>}

//           {error && <p style={{ color: "red" }}>{error}</p>}

//           {!loading && history.length === 0 && (
//             <p style={{ color: "#047857" }}>
//               No predictions yet.
//             </p>
//           )}

//           {history.map((item) => (
//             <div
//               key={item.id}
//               style={{
//                 padding: "12px 0",
//                 borderBottom: "1px solid #e5e7eb",
//               }}
//             >
//               <strong>{item.disease_name}</strong>
//               <p style={{ margin: "4px 0", color: "#065f46" }}>
//                 Confidence: {item.confidence}%
//               </p>
//               <small style={{ color: "#6b7280" }}>
//                 {new Date(item.created_at).toLocaleString()}
//               </small>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }
import { useEffect, useState } from "react";

export default function Profile() {
  const [history, setHistory] = useState([]);
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const token = localStorage.getItem("token");

        /* -------- fetch user info -------- */
        const userRes = await fetch("http://127.0.0.1:8000/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!userRes.ok) {
          throw new Error("Failed to fetch user");
        }

        const userData = await userRes.json();
        setUser(userData);

        /* -------- fetch history -------- */
        const historyRes = await fetch("http://127.0.0.1:8000/history", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!historyRes.ok) {
          throw new Error("Failed to fetch history");
        }

        const historyData = await historyRes.json();
        setHistory(historyData);
      } catch (err) {
        setError("Unable to load profile data");
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #ecfeff, #f0fdf4)",
        padding: "40px",
      }}
    >
      <h1
        style={{
          fontSize: "36px",
          fontWeight: "700",
          color: "#065f46",
          marginBottom: "30px",
        }}
      >
        👤 Your Profile
      </h1>

      {/* User Info Card */}
      <div
        style={{
          background: "#ffffff",
          borderRadius: "20px",
          padding: "24px",
          boxShadow: "0 15px 30px rgba(0,0,0,0.12)",
          maxWidth: "500px",
          marginBottom: "40px",
        }}
      >
        <h2 style={{ color: "#047857", fontSize: "22px" }}>
          User Information
        </h2>

        {user ? (
          <>
            <p style={{ marginTop: "10px", color: "#065f46" }}>
              <strong></strong> {user.name}
            </p>
            <p style={{ marginTop: "6px", color: "#065f46" }}>
              <strong>Email:</strong> {user.email}
            </p>
          </>
        ) : (
          <p>Loading user info...</p>
        )}
      </div>

      {/* Prediction History */}
      <div>
        <h2
          style={{
            fontSize: "24px",
            color: "#065f46",
            marginBottom: "20px",
          }}
        >
          🌱 Prediction History
        </h2>

        <div
          style={{
            background: "#ffffff",
            borderRadius: "18px",
            padding: "20px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
            maxWidth: "700px",
          }}
        >
          {loading && <p>Loading history...</p>}

          {error && <p style={{ color: "red" }}>{error}</p>}

          {!loading && history.length === 0 && (
            <p style={{ color: "#047857" }}>
              No predictions yet.
            </p>
          )}

          {history.map((item) => (
            <div
              key={item.id}
              style={{
                padding: "12px 0",
                borderBottom: "1px solid #e5e7eb",
              }}
            >
              <strong>{item.disease_name}</strong>
              <p style={{ margin: "4px 0", color: "#065f46" }}>
                Confidence: {item.confidence}%
              </p>
              <small style={{ color: "#6b7280" }}>
                {new Date(item.created_at).toLocaleString()}
              </small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
