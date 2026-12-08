const PEOPLE = [
  {
    role: "Clothing brand owner",
    name: "Allen Belmonte",
    links: [
      {
        label: "Instagram",
        href: "https://www.instagram.com/ken_thoyz?utm_source=ig_web_button_share_sheet&cnvx=ZDNlZDc0MzIxNw==",
      },
      { label: "Facebook", href: "https://www.facebook.com/Kenthoyzz" },
    ],
  },
  {
    role: "Web developer",
    name: "Jzbl",
    links: [
      { label: "GitHub", href: "https://github.com/jze-io" },
      { label: "Vercel", href: "https://vercel.com/jzebel" },
      {
        label: "Discord",
        href: "https://discord.com/users/1433985016727212055",
      },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand" aria-label="SPIN Clothing">
          SPIN
        </div>

        <div className="footer-people">
          {PEOPLE.map((person) => (
            <div className="footer-person" key={person.name}>
              <p className="footer-role">{person.role}</p>
              <p className="footer-name">{person.name}</p>
              <nav
                className="footer-person-links"
                aria-label={`${person.name} links`}
              >
                {person.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {link.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </nav>
            </div>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 SPIN Clothing. All rights reserved.</p>
        <p>Made for every turn of the day.</p>
      </div>
    </footer>
  );
}
