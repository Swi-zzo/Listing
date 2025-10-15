import { Route, Routes } from "react-router";

import HomePage from "./pages/HomePage";
import CreatePg from "./pages/CreatePg";
import DetailsPg from "./pages/DetailsPg";

const App = () => {
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_60%,#00FF9D40_100%)]" />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreatePg />} />
        <Route path="/note/:id" element={<DetailsPg />} />
      </Routes>
    </div>
  );
};
export default App;