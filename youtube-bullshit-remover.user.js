// ==UserScript==
// @name         YouTube Bullshit Remover
// @namespace    https://github.com/paulomanrique/youtube-bullshit-remover
// @version      0.2.1
// @description  Oculta o aviso “Contém promoção paga” e os cards de produtos sobre o vídeo no YouTube.
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @run-at       document-start
// @grant        GM_addStyle
// @updateURL    https://raw.githubusercontent.com/paulomanrique/youtube-bullshit-remover/main/youtube-bullshit-remover.user.js
// @downloadURL  https://raw.githubusercontent.com/paulomanrique/youtube-bullshit-remover/main/youtube-bullshit-remover.user.js
// ==/UserScript==

GM_addStyle(`
  .ytp-paid-content-overlay,
  ytm-paid-content-overlay-renderer,
  .ytp-featured-product,
  .ytp-featured-product-container,
  .ytp-timely-shelf-overlay {
    display: none !important;
  }
`);
