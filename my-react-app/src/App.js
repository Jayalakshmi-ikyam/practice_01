// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Signup from "./components/SignUp";
// import Login from "./components/Login";
// import EnterpriseProject from "./components/Enterprise";
// import Dashboard from "./components/Dashboard";
// import ApiCallExample from "./components/ApiCalling";

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Signup />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/enterprise" element={<EnterpriseProject />} />
//         <Route path="/dashboard" element={<Dashboard />} />

        
//       </Routes>
//     </Router>

    
//   );
// }

// export default App;





import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Signup from "./components/SignUp";
import Login from "./components/Login";
import EnterpriseProject from "./components/Enterprise";
import Dashboard from "./components/Dashboard";
import ApiCallExample from "./components/ApiCalling"; 

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/enterprise" element={<EnterpriseProject />} />
        <Route path="/dashboard" element={<Dashboard />} />

        
        <Route path="/api-data" element={
          <div>
            <h2 style={{ textAlign: 'center' }}>API Data</h2>
            <ApiCallExample />
          </div>
        } />
      </Routes>
    </Router>
  );
}

export default App;

