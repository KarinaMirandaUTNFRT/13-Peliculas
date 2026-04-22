import { LuGithub } from "react-icons/lu";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between p-8 bg-slate-400 text-slate-950 dark:bg-slate-900 dark:text-slate-300">
      <span className="text-xl font-bold">Movies CRD</span>
      <a href="#" className="bg-black text-white p-3 rounded-lg hover:bg-white hover:text-black transition-all duration-300">
        <LuGithub className="h-6 w-6"/>
      </a>
    </nav>
  );
};

export default Navbar;
