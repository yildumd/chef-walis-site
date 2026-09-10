import { Outlet } from "react-router-dom";
import Nav from "./Nav";
import Footer from "./Footer";
import ChatFAQ from "./ChatFAQ";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-parchment text-char">
      <Nav />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ChatFAQ />
    </div>
  );
}
