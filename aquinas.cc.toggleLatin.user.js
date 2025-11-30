// ==UserScript==
// @name         Toggle Latin
// @namespace    cbop.faith
// @version      2025-11-30
// @description  Show/Hide the Latin columns on aquinas.cc. Useful for copy/pasting blocks of text.
// @author       https://github.com/cbop-dev
// @match         http*://aquinas.cc/*
// @match         http*://*.aquinas.cc/*
// @icon         data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==
// @run-at       context-menu
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    const elements = document.querySelectorAll('[lang="la"]');
    elements.forEach((e)=>{e.style.display = e.style.display == 'none' ? 'table-cell': 'none'});
})();