import test from "node:test";import assert from "node:assert/strict";import {readFile} from "node:fs/promises";
const html=await readFile(new URL("../index.html",import.meta.url),"utf8"),app=await readFile(new URL("../app.js",import.meta.url),"utf8"),css=await readFile(new URL("../styles.css",import.meta.url),"utf8");
test("site blocks outbound connections",()=>assert.match(html,/connect-src 'none'/u));
test("site has one main heading and labelled navigation",()=>{assert.equal((html.match(/<h1\b/gu)||[]).length,1);assert.match(html,/<nav aria-label=/u);});
test("site exposes status changes",()=>{assert.match(html,/aria-live="polite"/u);assert.match(html,/tabindex="-1"/u);});
test("site does not render log values as HTML",()=>{assert.doesNotMatch(app,/innerHTML|insertAdjacentHTML|document\.write/u);assert.match(app,/textContent/u);});
test("site has narrow-screen and visible-focus styles",()=>{assert.match(css,/@media\(max-width:700px\)/u);assert.match(css,/:focus-visible/u);});
