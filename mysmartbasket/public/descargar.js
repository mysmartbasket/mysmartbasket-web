/*
 * /descargar.html — enlace único de descarga (Instagram, ManyChat, QR...).
 * iPhone/iPad → App Store; Android → Google Play; ordenador → se queda en la
 * página, que ya muestra las dos insignias y el acceso desde el navegador.
 * Va en un archivo aparte porque la CSP de la web no permite scripts inline.
 */
(function () {
  var APP_STORE = 'https://apps.apple.com/es/app/mysmartbasket/id6818565987';
  var GOOGLE_PLAY = 'https://play.google.com/store/apps/details?id=com.mysmartbasket.app';

  var ua = navigator.userAgent || '';
  // Los iPad con iPadOS 13+ se presentan como un Mac; se distinguen por la pantalla táctil.
  // Android se mira primero para que esa regla no lo confunda nunca con un iPad.
  var isAndroid = /Android/i.test(ua);
  var isIOS = !isAndroid && (/iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));

  if (isAndroid) window.location.replace(GOOGLE_PLAY);
  else if (isIOS) window.location.replace(APP_STORE);
})();
