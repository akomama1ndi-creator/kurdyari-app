import { API_KEY, SEASON } from '../config';

const BASE_URL = 'https://v3.football.api-sports.io';

// League IDs from API-Football's /leagues endpoint. Verify these yourself in
// the dashboard's API tester if a competition looks wrong — IDs are stable
// but worth double-checking after signing up.
export const LEAGUE_IDS = {
  epl: 39,
  laliga: 140,
  seriea: 135,
  bundesliga: 78,
  ligue1: 61,
  ucl: 2,
  uel: 3,
  uecl: 848,
};

async function apiGet(endpoint, params = {}) {
  const url = new URL(BASE_URL + endpoint);
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null) url.searchParams.append(k, v);
  });

  const res = await fetch(url.toString(), {
    headers: { 'x-apisports-key': API_KEY },
  });
  const json = await res.json();

  if (json.errors && Object.keys(json.errors).length > 0) {
    throw new Error(Object.values(json.errors).join(', '));
  }
  return json.response;
}

// Today's fixtures for a league (covers live + finished + upcoming in one call).
export function fetchFixturesToday(leagueId) {
  const today = new Date().toISOString().slice(0, 10);
  return apiGet('/fixtures', { league: leagueId, season: SEASON, date: today });
}

// Fixtures for a specific league on a specific date (YYYY-MM-DD).
const fixtureCache = new Map();
export async function fetchFixturesByDate(leagueId, date) {
  const key = `${leagueId}_${date}`;
  if (fixtureCache.has(key)) return fixtureCache.get(key);
  const data = await apiGet('/fixtures', { league: leagueId, season: SEASON, date });
  fixtureCache.set(key, data);
  return data;
}

export function fetchStandings(leagueId) {
  return apiGet('/standings', { league: leagueId, season: SEASON });
}

export function fetchLineups(fixtureId) {
  return apiGet('/fixtures/lineups', { fixture: fixtureId });
}

// --- Shape helpers: convert API-Football's response into what our UI expects ---

const LIVE_CODES = ['1H', '2H', 'HT', 'ET', 'P', 'LIVE', 'BT'];
const FINISHED_CODES = ['FT', 'AET', 'PEN'];

export function mapFixture(f) {
  const code = f.fixture.status.short;
  let status = 'scheduled';
  if (LIVE_CODES.includes(code)) status = 'live';
  else if (FINISHED_CODES.includes(code)) status = 'finished';

  return {
    id: String(f.fixture.id),
    status,
    minute: f.fixture.status.elapsed,
    time: new Date(f.fixture.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    home: { name: f.teams.home.name, score: f.goals.home, logo: f.teams.home.logo },
    away: { name: f.teams.away.name, score: f.goals.away, logo: f.teams.away.logo },
  };
}

export function mapStandingsRow(row) {
  return {
    pos: row.rank,
    team: row.team.name,
    logo: row.team.logo,
    p: row.all.played,
    gd: row.goalsDiff,
    pts: row.points,
  };
}
