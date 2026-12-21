import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  FINISH_PROGRESS, boardIndexFor, createLudoMatchState, moveLudoMatch,
  ownerHomeCount, ownerTokenTargetCount, rollLudoMatch,
} from '../../src/lib/ludoEngine.ts';
import type { LudoMatchState } from '../../src/lib/types.ts';

function createTable(seats: 2 | 4, winnerSeat: number) {
  const participants = Array.from({ length: seats }, (_, seatIndex) => ({
    id: `player-${seatIndex}`, name: `Player ${seatIndex + 1}`, avatar: 'P', seatIndex,
  }));
  const table = createLudoMatchState({ roomId: 'qa-room', challengeId: 'qa-match', seats, participants, activeStake: 0 });
  table.turnIndex = winnerSeat;
  table.turnOwnerId = participants[winnerSeat].id;
  return table;
}

function prepareLastToken(table: LudoMatchState, ownerId: string, progress: number) {
  const lanes = table.players.filter((lane) => lane.ownerId === ownerId);
  for (const lane of lanes) {
    for (const token of lane.tokens) {
      token.progress = FINISH_PROGRESS;
      token.finished = true;
    }
  }
  const lastLane = lanes.at(-1)!;
  const lastToken = lastLane.tokens.at(-1)!;
  lastToken.progress = progress;
  lastToken.finished = false;
  return { lastLane, lastToken };
}

for (const { id, seats, winnerSeat, target } of [
  { id: 'LUD-01', seats: 2, winnerSeat: 0, target: 8 },
  { id: 'LUD-02', seats: 2, winnerSeat: 1, target: 8 },
  { id: 'LUD-03', seats: 4, winnerSeat: 2, target: 4 },
] as const) {
  test(`${id} seat ${winnerSeat + 1} wins at ${target}/${target}`, () => {
    const table = createTable(seats, winnerSeat);
    const ownerId = table.turnOwnerId!;
    const { lastLane, lastToken } = prepareLastToken(table, ownerId, FINISH_PROGRESS - 1);
    assert.equal(ownerTokenTargetCount(table.players, ownerId), target);
    assert.equal(ownerHomeCount(table.players, ownerId), target - 1);
    const rolled = rollLudoMatch(table, ownerId, 1);
    const finished = moveLudoMatch(rolled, ownerId, lastLane.laneId, lastToken.id);
    assert.equal(ownerHomeCount(finished.players, ownerId), target);
    assert.equal(finished.phase, 'finished');
    assert.equal(finished.winnerOwnerId, ownerId);
    assert.equal(finished.canRoll, false);
    assert.throws(() => rollLudoMatch(finished, ownerId, 1), /already finished/);
    assert.throws(() => moveLudoMatch(finished, ownerId, lastLane.laneId, lastToken.id), /already finished/);
    assert.equal(ownerHomeCount(table.players, ownerId), target - 1);
  });
}

test('LUD-04 finishing the first house does not end a two-house match', () => {
  const table = createTable(2, 0);
  const ownerId = table.turnOwnerId!;
  const lane = table.players[0];
  lane.tokens.forEach((token, index) => {
    token.progress = index === 0 ? FINISH_PROGRESS - 1 : FINISH_PROGRESS;
    token.finished = index !== 0;
  });
  const next = moveLudoMatch(rollLudoMatch(table, ownerId, 1), ownerId, lane.laneId, lane.tokens[0].id);
  assert.equal(ownerHomeCount(next.players, ownerId), 4);
  assert.equal(next.phase, 'playing');
  assert.equal(next.winnerOwnerId, null);
  assert.equal(next.canRoll, true);
});

test('LUD-05 a capture banks the last token and returns the captured token to base', () => {
  const table = createTable(2, 0);
  const ownerId = table.turnOwnerId!;
  const { lastLane, lastToken } = prepareLastToken(table, ownerId, 1);
  const defenderLane = table.players[2];
  const defender = defenderLane.tokens[0];
  defender.progress = 15;
  assert.equal(boardIndexFor(lastLane, { ...lastToken, progress: 2 }), boardIndexFor(defenderLane, defender));
  const finished = moveLudoMatch(rollLudoMatch(table, ownerId, 1), ownerId, lastLane.laneId, lastToken.id);
  assert.equal(finished.players[2].tokens[0].progress, -1);
  assert.equal(finished.players[2].tokens[0].finished, false);
  assert.equal(ownerHomeCount(finished.players, ownerId), 8);
  assert.equal(finished.lastMove?.captured, true);
  assert.equal(finished.winnerOwnerId, ownerId);
  assert.equal(finished.phase, 'finished');
});

test('LUD-06 an overshoot cannot bank the last token', () => {
  const table = createTable(2, 0);
  const ownerId = table.turnOwnerId!;
  const { lastLane, lastToken } = prepareLastToken(table, ownerId, FINISH_PROGRESS - 1);
  assert.throws(() => moveLudoMatch(rollLudoMatch(table, ownerId, 2), ownerId, lastLane.laneId, lastToken.id), /cannot move|not your turn/i);
  assert.equal(ownerHomeCount(table.players, ownerId), 7);
  assert.equal(table.phase, 'playing');
});
