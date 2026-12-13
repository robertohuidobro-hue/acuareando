/* ============================================================
   ACUAREANDO — Configuración de publicidad (AdMob)
   ------------------------------------------------------------
   IDs reales de la cuenta AdMob de Roberto integrados el
   12-12-2026. mode: "production" es el modo de publicación.

   Para desarrollo seguro, cambia SOLO esta línea a
   mode: "test" y se usarán los IDs de prueba oficiales de
   Google. Nunca pulses anuncios reales propios: puede
   invalidar la cuenta de AdMob.

   - appId: ID de aplicación AdMob, con ~  (va también en
     android/app/src/main/res/values/strings.xml)
   - banner / rewarded / interstitial: IDs de unidad, con /
   - publisherId: ID de editor para app-ads.txt (pub-...)
   ============================================================ */
window.ACUAREANDO_ADS = {
  mode: "production", // "test" para desarrollo | "production" para publicar
  production: {
    appId: "ca-app-pub-1592024252832745~5927296165",
    banner: "ca-app-pub-1592024252832745/1988051157",
    rewarded: "ca-app-pub-1592024252832745/3820007571",
    interstitial: "ca-app-pub-1592024252832745/1746322667",
    publisherId: "pub-1592024252832745"
  },
  test: {
    appId: "ca-app-pub-3940256099942544~3347511713",
    banner: "ca-app-pub-3940256099942544/9214589741",
    rewarded: "ca-app-pub-3940256099942544/5224354917",
    interstitial: "ca-app-pub-3940256099942544/1033173712"
  }
};
