// import { Link } from "react-router-dom";

// const Sidebar = () => {
//   return (
//     <div style={{
//       width: "220px",
//       height: "100vh",
//       background: "#0f3d2e",
//       color: "white",
//       padding: "20px",
//       position: "fixed",
//       left: 0,
//       top: 0
//     }}>
//       <h2 style={{ marginBottom: "40px" }}>🌿 Plant AI</h2>

//       <nav style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
//         <Link to="/predict" style={{ color: "white", textDecoration: "none" }}>
//           🌱 Predict Disease
//         </Link>

//         <Link to="/profile" style={{ color: "white", textDecoration: "none" }}>
//           👤 Your Profile
//         </Link>
//       </nav>
//     </div>
//   );
// };



// export default Sidebar;
import { Link, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token"); // JWT clear
    navigate("/login");               // redirect to login
  };

  return (
    <div
      style={{
        width: "220px",
        height: "100vh",
        background: "#0f3d2e",
        color: "white",
        padding: "20px",
        position: "fixed",
        left: 0,
        top: 0,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <h2 style={{ marginBottom: "40px" }}>🌿 Plant AI</h2>

      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <Link to="/predict" style={{ color: "white", textDecoration: "none" }}>
          🌱 Predict Disease
        </Link>

        <Link to="/profile" style={{ color: "white", textDecoration: "none" }}>
          👤 Your Profile
        </Link>
      </nav>

      {/* LOGOUT BUTTON */}
      <button
        onClick={handleLogout}
        style={{
          marginTop: "auto",
          background: "#dc2626",
          color: "white",
          padding: "12px",
          borderRadius: "10px",
          border: "none",
          cursor: "pointer",
          fontSize: "15px",
        }}
      >
        🚪 Logout
      </button>
    </div>
  );
};

export default Sidebar;
