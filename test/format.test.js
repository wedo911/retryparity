import test from "node:test";import assert from "node:assert/strict";import {auditRetries} from "../src/audit.js";import {formatGithub,formatText} from "../src/format.js";
const input='{"case_id":1,"arm":"a","attempt":1,"status":"error"}\n{"case_id":1,"arm":"b","attempt":1,"status":"success"}',report=await auditRetries(input,{maxAttempts:2});
test("text report shows each arm and policy",()=>{const out=formatText(report);assert.match(out,/first-success/u);assert.match(out,/"a": 1 calls/u);assert.match(out,/early stops/u);});
test("text report includes the exact log fingerprint",()=>assert.match(formatText(report),/Log SHA-256: [a-f0-9]{64}/u));
test("GitHub report includes line annotations",()=>assert.match(formatGithub(report,"attempts.jsonl"),/file=attempts.jsonl,line=1/u));
test("GitHub report escapes workflow command characters",()=>{const changed={...report,issues:[{...report.issues[0],message:"bad: 5%, now"}]};assert.match(formatGithub(changed),/bad%3A 5%25%2C now/u);});
