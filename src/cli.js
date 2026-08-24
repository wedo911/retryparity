#!/usr/bin/env node
import {readFile,writeFile} from "node:fs/promises";import {pathToFileURL} from "node:url";import {auditRetries} from "./audit.js";import {formatGithub,formatText} from "./format.js";
const HELP=`RetryParity - audit first-success retry policy across evaluation arms

Usage: retryparity ATTEMPTS.jsonl [options]

Options:
  --max-attempts N      Declared total attempt cap (default: 3)
  --arms A,B            Expected arm names (otherwise inferred)
  --case-field NAME     Case ID field (default: case_id)
  --arm-field NAME      Arm/model field (default: arm)
  --attempt-field NAME  Attempt number field (default: attempt)
  --status-field NAME   success/error field (default: status)
  --format FORMAT       text, json, or github
  --output FILE         Write without overwriting
  --no-fail             Exit 0 despite policy violations
`;
export function parseArgs(argv){const args=[...argv];if(!args.length||args[0]==="--help"||args[0]==="-h")return {help:true};const out={input:args.shift(),format:"text",noFail:false};const take=f=>{const v=args.shift();if(!v||v.startsWith("--"))throw new Error(`${f} needs a value.`);return v;};while(args.length){const a=args.shift();if(a==="--no-fail")out.noFail=true;else if(a==="--max-attempts")out.maxAttempts=take(a);else if(a==="--arms")out.arms=take(a);else if(a==="--case-field")out.caseField=take(a);else if(a==="--arm-field")out.armField=take(a);else if(a==="--attempt-field")out.attemptField=take(a);else if(a==="--status-field")out.statusField=take(a);else if(a==="--format")out.format=take(a);else if(a==="--output")out.output=take(a);else throw new Error(`Unknown option: ${a}`);}if(!new Set(["text","json","github"]).has(out.format))throw new Error("Format must be text, json, or github.");return out;}
export async function run(argv,streams={stdout:process.stdout}){const o=parseArgs(argv);if(o.help){streams.stdout.write(HELP);return 0;}const input=await readFile(o.input,"utf8"),report=await auditRetries(input,o);const rendered=o.format==="json"?`${JSON.stringify(report,null,2)}\n`:o.format==="github"?formatGithub(report,o.input):formatText(report);if(o.output)await writeFile(o.output,rendered,{encoding:"utf8",flag:"wx"});else streams.stdout.write(rendered);return report.status==="policy-violation"&&!o.noFail?1:0;}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)run(process.argv.slice(2)).then(code=>{process.exitCode=code;}).catch(error=>{process.stderr.write(`RetryParity error: ${error.message}\n`);process.exitCode=2;});
