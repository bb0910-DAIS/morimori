import { BrowserRouter, Routes, Route } from "react-router-dom";

import Welcome from "./pages/Welcome";
import MokuikuHome from "./pages/MokuikuHome";
import OwnerHome from "./pages/OwnerHome";

import Forest from "./pages/Forest";
import Gift from "./pages/Gift";
import Profile from "./pages/Profile";

import Report from "./pages/Report";
import Account from "./pages/Account";

export default function AppRoutes() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Welcome />} />

        <Route path="/mokuiku" element={<MokuikuHome />} />

        <Route path="/owner" element={<OwnerHome />} />

        <Route path="/forest" element={<Forest />} />

        <Route path="/gift" element={<Gift />} />

        <Route path="/profile" element={<Profile />} />

        <Route path="/report" element={<Report />} />

<Route path="/account" element={<Account />} />

      </Routes>

    </BrowserRouter>
  );
}