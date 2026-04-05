import { Routes, Route } from "react-router-dom";
import AppLayout from "./layout/AppLayout";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Insights from "./pages/Insights";

const App = () => {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index        element={<Dashboard />}    />
        <Route path="transactions" element={<Transactions />} />
        <Route path="insights"     element={<Insights />}     />
      </Route>
    </Routes>
  );
};

export default App;