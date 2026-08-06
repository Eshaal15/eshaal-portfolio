function Footer() {
  return (
    <footer className="border-t border-slate-800 py-8 text-center bg-slate-950">
      <h3 className="text-xl font-semibold text-white">
        Eshaal Khan
      </h3>

      <p className="text-gray-400 mt-2">
        AI & AIOps Engineer • Machine Learning • Cloud Computing
      </p>

      <p className="text-gray-500 text-sm mt-6">
        © {new Date().getFullYear()} Eshaal Khan. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;