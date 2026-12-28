// Legătura cu baza de date. Cheia este cea publică: cu ea se pot doar citi întrebările.
window.KIDSTRIVIA={url:'https://pheqvoesowxjwfjyoqqt.supabase.co',cheie:'sb_publishable_lloDqXj5sM3hQGi1HV9XCg_yB7KlXcB'};
// În aplicație, ecranul nu se mărește din greșeală; pe site, mărirea rămâne pentru cine are nevoie de ea.
if(/KidsTriviaApp/.test(navigator.userAgent)){document.querySelector('meta[name=viewport]').content+=',maximum-scale=1,user-scalable=no';document.head.insertAdjacentHTML('beforeend','<style>html{touch-action:pan-x pan-y}</style>');addEventListener('touchmove',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false})}
if('serviceWorker' in navigator&&!/KidsTriviaApp/.test(navigator.userAgent)&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');
// Versiunea arătată jos, în meniu
KIDSTRIVIA.v='28 dec, 03:10';
