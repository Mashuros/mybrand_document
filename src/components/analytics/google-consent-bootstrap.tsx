export const googleConsentBootstrap = [
  "(function(){",
  'var choice="denied";',
  'try{if(window.localStorage.getItem("duy-anh-analytics-consent")==="granted")choice="granted"}catch(e){}',
  "window.dataLayer=window.dataLayer||[];",
  "window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};",
  'window.gtag("consent","default",{analytics_storage:choice,ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});',
  "})();",
].join("");
