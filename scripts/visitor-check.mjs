import assert from "node:assert/strict";
import { chromium } from "playwright-core";
const browser=await chromium.launch({channel:"chrome",headless:true});
try{
 for(const width of [360,768,1440]){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
  page.setDefaultTimeout(7000);
  await page.addInitScript(()=>localStorage.setItem("m4st_cookie_consent","essential"));
  await page.goto("http://127.0.0.1:4188/",{waitUntil:"domcontentloaded"});
  const area=page.locator("#studio");
  const click=name=>area.getByRole("button",{name,exact:true}).click();
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:'visitor-shots/home-'+width+'.jpg',quality:84});
  await area.screenshot({path:'visitor-shots/studio-'+width+'.jpg',quality:84});
  await click("Playground");
  await click("Trigger a rate limit");
  await area.getByText("Primary · 429").waitFor();
  await click("Cache");await click("Run phrase");await click("Run phrase");
  await area.getByText(/Hit · reused/).waitFor();
  await click("Agent mission");await click("Test");await click("Fail tests");
  await area.getByText(/1 revisions/).waitFor();
  await click("Video cuts");await click("Play original instead");
  assert.ok(await area.locator('video').evaluate(async video=>{
    video.preload='metadata';video.load();
    return new Promise(resolve=>{video.onloadedmetadata=()=>resolve(video.duration>0);video.onerror=()=>resolve(false);setTimeout(()=>resolve(false),4500)});
  }),"KairoCut media metadata");
  await click("Surprise me ↗");await page.keyboard.press("Control+k");
  await area.locator("#project-query").fill("kairocut");await area.locator("summary").first().waitFor();
  await click("Build log");assert.equal(await area.locator("time").count(),5);
  await area.getByText("How M4ST grew").click();
  assert.equal(await area.locator(".vs-history article").count(),7);
  await click("Pet guide");await area.locator("select").selectOption("1");
  await click("Try failover →");await area.getByText("Trigger a rate limit").waitFor();
  await area.locator(".vs-passport summary").click();
  await area.getByRole("checkbox").check();
  await page.waitForFunction(()=>Boolean(localStorage.getItem("m4st_passport_v1")));
  await page.reload({waitUntil:"domcontentloaded"});
  await area.locator(".vs-passport summary").click();
  await area.getByRole("checkbox").uncheck();
  assert.equal(await page.evaluate(()=>localStorage.getItem("m4st_passport_v1")),null);
  await click("Hiring");assert.ok(await area.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  await area.getByText("Résumé & PDF").click();await page.getByText("Print / Save as PDF").waitFor();
  await page.goto("http://127.0.0.1:4188/",{waitUntil:"domcontentloaded"});
  await page.getByText("Load Into Inquiry Form",{exact:false}).first().click();
  assert.match(await page.locator("#c-msg").inputValue(),/Estimated Budget/);
  await page.locator(".topnav a[href=\"/services\"]").evaluate(el=>el.click());
  await page.getByText("Request This Sprint",{exact:false}).first().click();
  assert.match(await page.locator("#c-msg").inputValue(),/Interested in/);
  console.log("Visitor flows passed at",width);await page.close();
 }
}finally{await browser.close()}
