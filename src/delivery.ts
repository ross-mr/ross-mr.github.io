type Position = { x: number; y: number };
type Observation = 'clear' | 'blocked';
type Move = Position & { observation?: Observation };

const kitchen = { x: 13, y: 50 };
const junction = { x: 29, y: 50 };
const nearChair = { x: 54, y: 50 };
const lounge = { x: 87, y: 50 };
const bypass = [{ x: 29, y: 78 }, { x: 71, y: 78 }, { x: 71, y: 50 }];

function chooseRoute(observation: Observation) {
  return observation === 'blocked' ? 'detour' : 'short';
}

export function planDelivery(recallEpisode: boolean, chairIsPresent: boolean) {
  const moves: Move[] = [junction];
  const inspectionPoint = recallEpisode ? junction : nearChair;
  if (!recallEpisode) moves.push(nearChair);

  // The simulator supplies the current observation at the inspection point.
  const observation = chairIsPresent ? 'blocked' : 'clear';
  moves.push({ ...inspectionPoint, observation });

  const route = chooseRoute(observation);
  const backtracked = route === 'detour' && !recallEpisode;
  if (route === 'detour') {
    if (backtracked) moves.push(junction);
    moves.push(...bypass);
  }
  moves.push(lounge);

  const explanation = observation === 'clear'
    ? 'I took the short hallway because my check found it clear.'
    : backtracked
      ? 'I detected a chair ahead, returned to the junction, and used the bypass.'
      : 'I used the bypass because my check confirmed a chair was blocking the hallway.';

  return { start: kitchen, end: lounge, moves, route, backtracked, explanation };
}
