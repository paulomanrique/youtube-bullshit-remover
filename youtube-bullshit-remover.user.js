// ==UserScript==
// @name         YouTube Bullshit Remover
// @namespace    https://github.com/paulomanrique/youtube-bullshit-remover
// @version      0.1.0
// @description  Oculta o aviso “Contém promoção paga” no player e nas prévias do YouTube.
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @run-at       document-start
// @grant        GM_addStyle
// @updateURL    https://raw.githubusercontent.com/paulomanrique/youtube-bullshit-remover/main/youtube-bullshit-remover.user.js
// @downloadURL  https://raw.githubusercontent.com/paulomanrique/youtube-bullshit-remover/main/youtube-bullshit-remover.user.js
// ==/UserScript==

GM_addStyle(`
  .ytp-paid-content-overlay,
  ytm-paid-content-overlay-renderer {
    display: none !important;
  }
`);
