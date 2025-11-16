import { NavLink } from "react-router-dom";
import { FaHome, FaChartBar, FaBalanceScale } from "react-icons/fa";

export default function Sidebar() {
  const baseClasses =
    "flex items-center gap-3 px-4 py-2 rounded-lg transition font-medium hover:bg-gray-200 dark:hover:bg-gray-700";

  const activeClasses =
    "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300";

  return (
    <div className="w-64 bg-white dark:bg-gray-900 shadow h-full p-6 space-y-6 text-gray-700 dark:text-gray-200">
      <h2 className="text-lg font-semibold">Navigation</h2>

      <nav className="flex flex-col space-y-3">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? `${baseClasses} ${activeClasses}` : baseClasses
          }
        >
          <FaHome size={18} /> <span>Brands</span>
        </NavLink>

        <NavLink
          to="/brand/691716d7ba50dc0b7e7828de"
          className={({ isActive }) =>
            isActive ? `${baseClasses} ${activeClasses}` : baseClasses
          }
        >
          <FaChartBar size={18} /> <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/compare"
          className={({ isActive }) =>
            isActive ? `${baseClasses} ${activeClasses}` : baseClasses
          }
        >
          <FaBalanceScale size={18} /> <span>Compare</span>
        </NavLink>
      </nav>
    </div>
  );
}
