#!/usr/bin/env node
import { APP_NAME, silenceNodeWarnings } from "./config.ts";
import { configureHttpDispatcher } from "./core/http-dispatcher.ts";
import { main } from "./main.ts";

process.title = `${APP_NAME}-rpc`;
process.env.PI_CODING_AGENT = "true";
process.env.AI_AGENT = "pi";
silenceNodeWarnings();

configureHttpDispatcher();

main(["--mode", "rpc", ...process.argv.slice(2)]);
