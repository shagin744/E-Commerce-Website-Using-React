import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-10 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-md bg-orange-500 font-black text-slate-950">
                M
              </span>
              <h3 className="text-2xl font-black text-white">MegaStore</h3>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-400">
              Your one-stop destination for fashion, electronics, jewelry, watches and everyday deals.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-black uppercase tracking-wide text-white">Shop</h4>
            <ul className="space-y-2">
              {[
                { to: "/category/fashion", label: "Fashion" },
                { to: "/category/jewelry", label: "Jewelry" },
                { to: "/category/watches", label: "Watches" },
                { to: "/category/electronics", label: "Electronics" },
              ].map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-sm transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-black uppercase tracking-wide text-white">Support</h4>
            <ul className="space-y-2">
              {["Contact Us", "FAQs", "Privacy Policy", "Terms"].map((label) => (
                <li key={label}>
                  <Link to="#" className="text-sm transition hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
          MegaStore Demo. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
