import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const RIOT_API_KEY = process.env.RIOT_API_KEY;
const REGION = 'ap'; // Asia Pacific
const CLUSTER = 'ap';

if (!RIOT_API_KEY) {
  console.error('RIOT_API_KEY is missing');
}

const riotAccountApi = axios.create({
  baseURL: `https://asia.api.riotgames.com`,
  headers: {
    'X-Riot-Token': RIOT_API_KEY,
  },
});

const valMatchApi = axios.create({
  baseURL: `https://${CLUSTER}.api.riotgames.com`,
  headers: {
    'X-Riot-Token': RIOT_API_KEY,
  },
});

export async function getAccountByRiotId(gameName: string, tagLine: string) {
  try {
    const response = await riotAccountApi.get(`/riot/account/v1/accounts/by-riot-id/${gameName}/${tagLine}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching account:', error);
    throw error;
  }
}

export async function getMatchesByPuuid(puuid: string) {
  try {
    const response = await valMatchApi.get(`/val/match/v1/matchlists/by-puuid/${puuid}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching matches:', error);
    throw error;
  }
}

export async function getMatchDetails(matchId: string) {
  try {
    const response = await valMatchApi.get(`/val/match/v1/matches/${matchId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching match details:', error);
    throw error;
  }
}
