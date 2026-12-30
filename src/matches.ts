import { readFileSync } from 'node:fs'; 

export interface Match {
    home: string;
    away: string;
    homeGoals: number;
    awayGoals: number;
}

export function loadMatches(path: string): Match[] {
    const text = readFileSync(path, 'utf-8');
    const lines = text.trim().split('\n');
    const matches: Match[] = [];

    for (let i = 1; i < lines.length; i++) {
        const cols = lines[i].split(',');
        matches.push({
            home: cols[1],
            away: cols[2],
            homeGoals: Number(cols[3]),
            awayGoals: Number(cols[4]),
        });
    }
    return matches;
}