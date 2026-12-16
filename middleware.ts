import { NextResponse } from "next/server";

/* Отключено 16.12.2026.

   Раньше здесь были две задачи, и обе теперь решены без запуска кода
   на каждый заход:
   1. Передача адреса страницы в каркас для выбора языка. Теперь язык
      определяет сам каркас (app/components/SiteShell.jsx) по адресу.
   2. Пометка "не заносить в поиск" для служебного адреса vercel.app.
      Теперь она ставится в next.config.mjs, а кроме того служебный
      адрес и так навсегда переадресуется на www.ricardo-demi.com.

   Этот файл запускался на каждый заход на сайт и вместе с каркасом
   заставлял собирать страницы заново, расходуя лимит Vercel. */
export function middleware() {
  return NextResponse.next();
}

export const config = {
  matcher: ["/__middleware-disabled__"],
};
