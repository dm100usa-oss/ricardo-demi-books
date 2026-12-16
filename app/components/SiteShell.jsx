"use client";

import { usePathname } from "next/navigation";
import Masthead from "./Masthead";
import Footer from "./Footer";
import FooterES from "./FooterES";

/* Общий каркас сайта. Язык определяется по адресу страницы: всё, что
   начинается с /es, рисуется на испанском, с испанским подвалом.
   Адрес известен уже при публикации, поэтому страницы готовятся заранее
   и сервер при заходе посетителя не работает. */
export default function SiteShell({ head, children }) {
  const pathname = usePathname() || "/";
  const isES = pathname === "/es" || pathname.startsWith("/es/");
  const lang = isES ? "es" : "en";

  return (
    <html lang={lang}>
      <head>{head}</head>
      <body>
        <Masthead lang={lang} />
        {children}
        {isES ? <FooterES /> : <Footer />}
      </body>
    </html>
  );
}
