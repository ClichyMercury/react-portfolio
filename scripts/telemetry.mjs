import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const ROOTS = [
  "ReactVueAngular",
  "flutter_man",
  "svelte_man",
  "back end",
  "python",
  "python/impervious",
  "python/fintrumites",
  "python/jeko-aml",
  "javaman",
  "AndroidStudioProjects",
].map((d) => join(homedir(), d));
const AUTHOR = "gaelelscientifico|ClichyMercury|GAEL SASSAN";
const MONTHS = 24;
const OUT = new URL("../src/data/telemetry.json", import.meta.url);

const readJson = (file) => {
  try {
    return JSON.parse(readFileSync(file, "utf8"));
  } catch {
    return {};
  }
};

const detectStacks = (dir) => {
  const stacks = new Set();
  if (existsSync(join(dir, "pubspec.yaml"))) stacks.add("Flutter");
  if (existsSync(join(dir, "composer.json"))) stacks.add("Laravel");
  if (existsSync(join(dir, "Cargo.toml"))) stacks.add("Rust");
  if (existsSync(join(dir, "go.mod"))) stacks.add("Go");
  if (["pyproject.toml", "requirements.txt"].some((f) => existsSync(join(dir, f)))) stacks.add("Python");
  const pkg = readJson(join(dir, "package.json"));
  const deps = { ...pkg.dependencies, ...pkg.devDependencies };
  const map = [
    ["@sveltejs/kit", "SvelteKit"],
    ["next", "Next.js"],
    ["@adonisjs/core", "AdonisJS"],
    ["@nestjs/core", "NestJS"],
    ["fastify", "Fastify"],
    ["vue", "Vue"],
    ["@angular/core", "Angular"],
  ];
  for (const [dep, name] of map) if (deps[dep]) stacks.add(name);
  if (deps["react-native"]) stacks.add("React Native");
  else if (deps.react && !deps.next) stacks.add("React");
  if (!stacks.has("Flutter") && (existsSync(join(dir, "build.gradle.kts")) || existsSync(join(dir, "app/build.gradle.kts")))) stacks.add("Kotlin");
  if (!stacks.size && existsSync(join(dir, "package.json"))) stacks.add("Node.js");
  return [...stacks];
};

const monthKeys = () => {
  const keys = [];
  const d = new Date();
  d.setDate(1);
  for (let i = MONTHS - 1; i >= 0; i--) {
    const m = new Date(d.getFullYear(), d.getMonth() - i, 1);
    keys.push(`${m.getFullYear()}-${String(m.getMonth() + 1).padStart(2, "0")}`);
  }
  return keys;
};

const keys = monthKeys();
const perMonth = Object.fromEntries(keys.map((k) => [k, 0]));
const perStack = {};
let repos = 0;
let commits = 0;
const localActiveDays = new Set();

for (const root of ROOTS) {
  if (!existsSync(root)) continue;
  for (const name of readdirSync(root)) {
    const dir = join(root, name);
    if (!existsSync(join(dir, ".git"))) continue;
    let log = "";
    try {
      log = execFileSync(
        "git",
        ["-C", dir, "log", "--all", "--no-merges", "-i", "-E", `--author=${AUTHOR}`, `--since=${MONTHS} months ago`, "--format=%ad", "--date=format:%Y-%m-%d"],
        { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }
      );
    } catch {
      continue;
    }
    const days = log.split("\n").filter(Boolean);
    for (const day of days) localActiveDays.add(day);
    const dates = days.map((day) => day.slice(0, 7));
    if (!dates.length) continue;
    repos++;
    commits += dates.length;
    for (const m of dates) if (m in perMonth) perMonth[m]++;
    const last = dates[0];
    for (const stack of detectStacks(dir)) {
      perStack[stack] ??= { commits: 0, repos: 0, last: "" };
      perStack[stack].commits += dates.length;
      perStack[stack].repos++;
      if (last > perStack[stack].last) perStack[stack].last = last;
    }
  }
}

const GITHUB_LOGIN = "ClichyMercury";
const FIRST_YEAR = 2023;

const fetchYear = (year) => {
  const query = `query($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } }
      }
    }
  }`;
  const out = execFileSync(
    "gh",
    ["api", "graphql", "-f", `query=${query}`, "-f", `login=${GITHUB_LOGIN}`, "-f", `from=${year}-01-01T00:00:00Z`, "-f", `to=${year}-12-31T23:59:59Z`],
    { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }
  );
  const calendar = JSON.parse(out).data.user.contributionsCollection.contributionCalendar;
  const days = calendar.weeks
    .flatMap((w) => w.contributionDays)
    .filter((d) => d.date.startsWith(String(year)));
  return { year, total: calendar.totalContributions, days };
};

const DAY_MS = 86_400_000;

const streakRuns = (days) => {
  const runs = [];
  let run = null;
  let prev = null;
  for (const d of [...days].sort((a, b) => a.date.localeCompare(b.date))) {
    const time = Date.parse(d.date);
    const contiguous = prev !== null && time - prev === DAY_MS;
    prev = time;
    if (d.contributionCount > 0) {
      if (run && contiguous) {
        run.end = d.date;
        run.length++;
      } else {
        run = { start: d.date, end: d.date, length: 1 };
        runs.push(run);
      }
    } else {
      run = null;
    }
  }
  return runs;
};

const summarizeYear = ({ year, total, days }, runs, activity) => {
  const months = Array.from({ length: 12 }, (_, i) => ({ month: `${year}-${String(i + 1).padStart(2, "0")}`, contributions: 0 }));
  let activeDays = 0;
  for (const d of days) {
    months[Number(d.date.slice(5, 7)) - 1].contributions += d.contributionCount;
    if (activity.get(d.date) > 0) activeDays++;
  }
  const first = `${year}-01-01`;
  const last = `${year}-12-31`;
  const longestStreak = Math.max(0, ...runs.filter((r) => r.end >= first && r.start <= last).map((r) => r.length));
  return { year, total, activeDays, longestStreak, months };
};

const previous = readJson(OUT);
const fetched = new Map();
for (let year = new Date().getFullYear(); year >= FIRST_YEAR - 1; year--) {
  try {
    fetched.set(year, fetchYear(year));
  } catch {
    if (year >= FIRST_YEAR) console.warn(`telemetry: GitHub contributions for ${year} unavailable`);
  }
}
const activity = new Map();
for (const d of [...fetched.values()].flatMap((y) => y.days)) activity.set(d.date, d.contributionCount);
for (const day of localActiveDays) if (activity.has(day) && !activity.get(day)) activity.set(day, 1);
const runs = streakRuns([...activity].map(([date, contributionCount]) => ({ date, contributionCount })));
const years = [];
for (let year = new Date().getFullYear(); year >= FIRST_YEAR; year--) {
  const raw = fetched.get(year);
  const kept = previous.years?.find((y) => y.year === year);
  if (raw) years.push(summarizeYear(raw, runs, activity));
  else if (kept) years.push(kept);
}

const data = {
  generatedAt: new Date().toISOString().slice(0, 10),
  months: keys.map((k) => ({ month: k, commits: perMonth[k] })),
  stacks: Object.entries(perStack)
    .map(([name, s]) => ({ name, ...s }))
    .sort((a, b) => b.commits - a.commits),
  totals: { repos, commits },
  years,
};

mkdirSync(new URL("../src/data/", import.meta.url), { recursive: true });
writeFileSync(OUT, JSON.stringify(data, null, 2) + "\n");
console.log(`telemetry: ${repos} repos, ${commits} commits over ${MONTHS} months → src/data/telemetry.json`);
