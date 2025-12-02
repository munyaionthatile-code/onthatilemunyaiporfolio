import { Mail, Linkedin, FileText, Dribbble, Phone } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    {
      icon: Mail,
      label: "Email",
      href: "mailto:relomrelo@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      href: "tel:0658344907"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://linkedin.com"
    },
    {
      icon: FileText,
      label: "Resume",
      href: "#"
    }
  ];

  return (
    <footer className="bg-neutral-900 text-neutral-100 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl mb-2">Let's Work Together</h3>
            <p className="text-neutral-400 mb-4">
              Always open to discussing new projects and opportunities
            </p>
            <div className="space-y-2">
              <p className="text-neutral-300">
                <a href="mailto:relomrelo@gmail.com" className="hover:text-blue-400 transition-colors">
                  relomrelo@gmail.com
                </a>
              </p>
              <p className="text-neutral-300">
                <a href="tel:0658344907" className="hover:text-blue-400 transition-colors">
                  065 834 4907
                </a>
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex flex-col items-center gap-2 hover:text-blue-400 transition-colors group"
                  aria-label={link.label}
                >
                  <div className="w-12 h-12 rounded-full bg-neutral-800 flex items-center justify-center group-hover:bg-neutral-700 transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-sm text-neutral-400">{link.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-neutral-800 text-center text-neutral-500 text-sm">
          <p>&copy; {currentYear} Onthatile Munyai. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}