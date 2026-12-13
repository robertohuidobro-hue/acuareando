/* Puente AdMob para Capacitor (@capacitor-community/admob v9).
   En navegador no hace nada y el juego usa la simulación.
   En Android: consentimiento UMP -> initialize -> anuncios.
   La recompensa solo se entrega si el vídeo recompensado
   termina y el plugin devuelve el premio. */
(function () {
  "use strict";
  var cfg = window.ACUAREANDO_ADS || { mode: "test", test: {}, production: {} };
  var ids = cfg.mode === "production" ? cfg.production : cfg.test;
  var ready = null;
  var bannerShown = false;

  function plugin() {
    var cap = window.Capacitor;
    if (!cap || !cap.Plugins || !cap.Plugins.AdMob) return null;
    if (cap.getPlatform && cap.getPlatform() === "web") return null;
    return cap.Plugins.AdMob;
  }
  function isNative() { return !!plugin(); }
  function validId(v) { return typeof v === "string" && /^ca-app-pub-\d{16}[\/~]\d{10}$/.test(v); }

  function ensureReady() {
    if (ready) return ready;
    var AdMob = plugin();
    if (!AdMob) return Promise.reject(new Error("AdMob no disponible fuera de Android"));
    ready = (async function () {
      var consent = await AdMob.requestConsentInfo();
      if (consent && consent.isConsentFormAvailable && consent.status === "REQUIRED") {
        consent = await AdMob.showConsentForm();
      }
      if (consent && consent.canRequestAds === false) {
        throw new Error("Sin consentimiento para pedir anuncios");
      }
      await AdMob.initialize({
        initializeForTesting: cfg.mode !== "production",
        maxAdContentRating: "General"
      });
      return true;
    })().catch(function (e) { ready = null; throw e; });
    return ready;
  }

  async function showBanner() {
    var AdMob = plugin();
    if (!AdMob || bannerShown || !validId(ids.banner)) return false;
    await ensureReady();
    await AdMob.showBanner({
      adId: ids.banner,
      adSize: "ADAPTIVE_BANNER",
      position: "BOTTOM_CENTER",
      margin: 84, /* por encima de la barra de pestañas */
      isTesting: cfg.mode !== "production"
    });
    bannerShown = true;
    document.body.classList.add("native-banner");
    return true;
  }
  async function hideBanner() {
    var AdMob = plugin();
    if (!AdMob || !bannerShown) return;
    try { await AdMob.hideBanner(); } catch (e) { /* sin banner */ }
    bannerShown = false;
    document.body.classList.remove("native-banner");
  }
  async function showRewarded() {
    var AdMob = plugin();
    if (!AdMob || !validId(ids.rewarded)) throw new Error("Unidad recompensada no configurada");
    await ensureReady();
    await AdMob.prepareRewardVideoAd({
      adId: ids.rewarded,
      isTesting: cfg.mode !== "production"
    });
    var reward = await AdMob.showRewardVideoAd();
    if (!reward) throw new Error("Vídeo cerrado sin recompensa");
    return reward;
  }
  async function showInterstitial() {
    var AdMob = plugin();
    if (!AdMob || !validId(ids.interstitial)) return false;
    await ensureReady();
    await AdMob.prepareInterstitial({
      adId: ids.interstitial,
      isTesting: cfg.mode !== "production"
    });
    await AdMob.showInterstitial();
    return true;
  }
  async function privacyOptions() {
    var AdMob = plugin();
    if (!AdMob) return false;
    await AdMob.showPrivacyOptionsForm();
    return true;
  }

  window.AcuareandoAds = {
    isNative: isNative,
    mode: cfg.mode,
    ensureReady: ensureReady,
    showBanner: showBanner,
    hideBanner: hideBanner,
    showRewarded: showRewarded,
    showInterstitial: showInterstitial,
    privacyOptions: privacyOptions
  };
})();
