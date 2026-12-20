#!/usr/bin/env node
import './failures.mjs';
import { build } from './build.mjs';

await build({
  feedUrl: 'https://madison.here.events/events.json',
  archiveUrl: 'https://raw.githubusercontent.com/sfosdal/madison-events/archive/events-archive.json',
});
