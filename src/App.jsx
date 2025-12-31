// import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
// import Sidebar from "./Sidebar";

// import PublicRoute from "./PublicRoute";
// import Landing from "./pages/Landing";
// import Predict from "./pages/Predict";
// import Profile from "./pages/Profile";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";

// import RequireAuth from "./RequireAuth";

// function Layout({ children }) {
//   const location = useLocation();

//   // hide sidebar on auth pages
//   const hideSidebar =
//     location.pathname === "/login" ||
//     location.pathname === "/signup";

//   return (
//     <>
//       {!hideSidebar && <Sidebar />}
//       <div style={{ marginLeft: hideSidebar ? "0" : "240px" }}>
//         {children}
//       </div>
//     </>
//   );
// }

// function App() {
//   return (
//     <Router>
//       <Layout>
//         <Routes>

//           {/* PUBLIC ROUTES */}
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />

//           {/* PROTECTED ROUTES */}
//           <Route
//             path="/"
//             element={
//               <RequireAuth>
//                 <Landing />
//               </RequireAuth>
//             }
//           />

//           <Route
//             path="/predict"
//             element={
//               <RequireAuth>
//                 <Predict />
//               </RequireAuth>
//             }
//           />

//           <Route
//             path="/profile"
//             element={
//               <RequireAuth>
//                 <Profile />
//               </RequireAuth>
//             }
//           />

//         </Routes>
//       </Layout>
//     </Router>
//   );
// }

// export default App;

// import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
// import Sidebar from "./Sidebar";

// import Landing from "./pages/Landing";
// import Predict from "./pages/Predict";
// import Profile from "./pages/Profile";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";

// import RequireAuth from "./RequireAuth";

// function Layout({ children }) {
//   const location = useLocation();

//   const hideSidebar =
//     location.pathname === "/login" ||
//     location.pathname === "/signup";

//   return (
//     <>
//       {!hideSidebar && <Sidebar />}
//       <div style={{ marginLeft: hideSidebar ? "0" : "240px" }}>
//         {children}
//       </div>
//     </>
//   );
// }

// function App() {
//   const token = localStorage.getItem("token");

//   return (
//     <Router>
//       <Layout>
//         <Routes>

//           {/* ROOT DECISION */}
//           <Route
//             path="/"
//             element={
//               token ? (
//                 <RequireAuth>
//                   <Landing />
//                 </RequireAuth>
//               ) : (
//                 <Navigate to="/login" />
//               )
//             }
//           />

//           {/* AUTH ROUTES */}
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />

//           {/* PROTECTED ROUTES */}
//           <Route
//             path="/predict"
//             element={
//               <RequireAuth>
//                 <Predict />
//               </RequireAuth>
//             }
//           />

//           <Route
//             path="/profile"
//             element={
//               <RequireAuth>
//                 <Profile />
//               </RequireAuth>
//             }
//           />

//           {/* FALLBACK */}
//           <Route path="*" element={<Navigate to="/" />} />

//         </Routes>
//       </Layout>
//     </Router>
//   );
// }

// export default App;


import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
import Sidebar from "./Sidebar";

import Landing from "./pages/Landing";
import Predict from "./pages/Predict";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import RequireAuth from "./RequireAuth";

function Layout({ children }) {
  const location = useLocation();

  const hideSidebar =
    location.pathname === "/login" ||
    location.pathname === "/signup";

  return (
    <>
      {!hideSidebar && <Sidebar />}
      <div style={{ marginLeft: hideSidebar ? "0" : "240px" }}>
        {children}
      </div>
    </>
  );
}

function App() {
  return (
    <Router>
      <Layout>
        <Routes>

          {/* AUTH ROUTES */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* PROTECTED ROUTES */}
          <Route
            path="/"
            element={
              <RequireAuth>
                <Landing />
              </RequireAuth>
            }
          />

          <Route
            path="/predict"
            element={
              <RequireAuth>
                <Predict />
              </RequireAuth>
            }
          />

          <Route
            path="/profile"
            element={
              <RequireAuth>
                <Profile />
              </RequireAuth>
            }
          />

          {/* FALLBACK */}
          <Route path="*" element={<Navigate to="/" />} />

        </Routes>
      </Layout>
    </Router>
  );
}

export default App;











