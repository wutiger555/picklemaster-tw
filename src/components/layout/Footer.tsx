import { Link } from 'react-router-dom';
import { ROUTES, BRAND } from '../../utils/constants';
import { ZONES, zoneLinks } from '../../config/zones';

const SITE_LINKS = [
  { path: ROUTES.ABOUT, label: '關於我們' },
  { path: ROUTES.RESOURCES, label: '協會與社群資源' },
  { path: ROUTES.CONTACT, label: '聯絡我們' },
  { path: ROUTES.PRIVACY_POLICY, label: '隱私權政策' },
];

/** 頁尾是完整的網站目錄，所有頁面都從這裡走得到 */
const Footer = () => (
  <footer className="print:hidden bg-ink text-white">
    {/* 球網 */}
    <div aria-hidden className="border-t-[6px] border-white">
      <div className="h-7 opacity-30" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '9px 9px' }} />
    </div>
    <div className="container mx-auto max-w-6xl px-4 pb-10 pt-12">
      <div className="border-t border-white/20">
        {ZONES.map((z) => (
          <div key={z.id} className="grid gap-x-8 border-b border-white/20 py-3.5 md:grid-cols-[150px_1fr]">
            <h2 className="font-round text-[22px] leading-[34px]">{z.name}</h2>
            <ul className="flex flex-wrap gap-x-5">
              {zoneLinks(z).map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="inline-block py-1 text-base text-white/85 underline-offset-4 hover:text-ball hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-col gap-3 text-sm text-white/75 md:flex-row md:items-center md:justify-between">
        <p>
          &copy; {new Date().getFullYear()} {BRAND.NAME_ZH} {BRAND.NAME}
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          {SITE_LINKS.map((l) => (
            <li key={l.path}>
              <Link to={l.path} className="inline-block py-1.5 hover:text-white hover:underline">
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <a href="https://github.com/wutiger555/picklemaster-tw" target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 hover:text-white hover:underline">
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </div>
  </footer>
);

export default Footer;
