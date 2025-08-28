import { useState } from "react";
import {
  HomeIcon,
  UserIcon,
  Cog6ToothIcon,
  ArrowLeftOnRectangleIcon,
  Bars3Icon,
} from "@heroicons/react/24/outline";

const navItems = [
  { label: "Dashboard", icon: HomeIcon },
  { label: "Users", icon: UserIcon },
  { label: "Settings", icon: Cog6ToothIcon },
  { label: "Logout", icon: ArrowLeftOnRectangleIcon },
];

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className={`flex flex-col bg-gray-800 text-white ${isOpen ? "w-64" : "w-20"} transition-all duration-300 h-screen`}>
      <div className="flex items-center justify-between p-4">
        <h1 className={`text-xl font-bold ${isOpen ? "block" : "hidden"}`}>MyApp</h1>
        <Bars3Icon
          className="h-6 w-6 cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        />
      </div>

      <nav className="flex-1 mt-4 space-y-1">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} className="flex items-center px-4 py-2 hover:bg-gray-700 cursor-pointer">
              <Icon className="h-6 w-6" />
              {isOpen && <span className="ml-4">{item.label}</span>}
            </div>
          );
        })}
      </nav>
    </div>
  );
}
