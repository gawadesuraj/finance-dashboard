import { useApp } from "../context/AppContext";

const RoleSwitcher = () => {
  const { role, setRole, darkMode } = useApp();

  return (
    <div className="flex items-center gap-2">
      <span
        className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}
      >
        Role:
      </span>

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className={`rounded-lg px-3 py-1.5 text-sm border outline-none transition
          ${
            darkMode
              ? "bg-[#111113] border-[#2a2a2a] text-white"
              : "bg-white border-gray-300 text-black"
          }`}
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
};

export default RoleSwitcher;
