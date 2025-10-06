import { Outlet } from "react-router";
import { Header } from "./Header/Header";
import { NavigationBar } from "./navigation/NavigationBar";
import { Footer } from "./footer/Footer";

export const Layout = () => {
  return (
    <div className="h-screen flex flex-col overflow-hidden">

      <div className="h-16 px-6 bg-gray-200 flex items-center">
        <Header />
      </div>

      <div className="flex flex-1 overflow-hidden">

        <aside className="hidden lg:flex lg:w-[280px] lg:p-4 space-y-1.5">
          <NavigationBar />
        </aside>

        <main className="flex-1 px-6 py-2 bg-gray-50">
          <Outlet />
        </main>
      </div>

      <footer className="h-12 bg-gray-100 flex items-center px-4">
        <Footer />
      </footer>
    </div>
  );
};
