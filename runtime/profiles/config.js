'use strict';
if (self===top && location.origin==='https://dokfa-tracker.github.io' &&
    ['/profiles/index.html','/profiles/'].includes(location.pathname)) {
  Object.defineProperty(window,'trackerProfiles',{value:Object.freeze({
    pages:true, base:'/', signup:false, google:true, ownerPilot:true,
    api:'https://rkxitpawkrvswktkcmgo.supabase.co/',key:'sb_publishable_7hcTTYiSPHjftred4TFyRw_N0yW80Pa'
  })});
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js',{scope:'/',updateViaCache:'none'}).catch(()=>{});
  import('./app.mjs?v=accounts3');
}
