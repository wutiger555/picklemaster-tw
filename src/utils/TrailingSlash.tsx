import { useContext, useMemo, type ReactNode } from 'react';
import { UNSAFE_NavigationContext as NavigationContext, type To } from 'react-router-dom';

/**
 * 站內連結的 href 一律補上結尾斜線。GitHub Pages 會把 /rules 轉址到 /rules/，
 * canonical 和 sitemap 也都用有斜線的網址，連結直接指過去，爬蟲不用多繞一次。
 * 只改畫面上的 href，站內點擊的導覽方式不變。
 */
const TrailingSlash = ({ children }: { children: ReactNode }) => {
  const nav = useContext(NavigationContext);
  const value = useMemo(
    () => ({
      ...nav,
      navigator: Object.create(nav.navigator, {
        createHref: {
          value: (to: To) => {
            const href = nav.navigator.createHref(to);
            const [, path, rest] = href.match(/^([^?#]*)(.*)$/)!;
            return path.endsWith('/') || /\.\w+$/.test(path) ? href : `${path}/${rest}`;
          },
        },
      }) as typeof nav.navigator,
    }),
    [nav],
  );
  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>;
};

export default TrailingSlash;
