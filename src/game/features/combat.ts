import { PLAYER_ATTACK_DAMAGE } from "../constants";
import { animateEntity } from "../engine/animate";
import { setGameScene } from "../engine/scene";
import { ENTITY_DEFS } from "../entities/definitions";
import type { AnimatedEntity, EntityDef } from "../entities/types";
import { isActionPressed } from "../input/controls";
import { isKeyHeld, isKeyPressed } from "../input/input";
import { playerStats } from "../state";

export type TurnPhase = "preparation" | "active" | "resolution" | "recovery";
export type ChallengeBase = {
  timeLimit: number;
};
type HoldChallenge = ChallengeBase & {
  type: "hold";
  requiredHoldTime: number;
  keys: string[];
};
type SpamChallenge = ChallengeBase & {
  type: "spam";
  requiredPresses: number;
  keys: [string];
};
type SequenceChallenge = ChallengeBase & {
  type: "sequence";
  keys: string[];
};

type ChallengeState = ChallengeStateBase &
  (SequenceChallengeState | HoldChallengeState | SpamChallengeState);
type ChallengeStateBase = { elapsedTime: number };

type SequenceChallengeState = SequenceChallenge & { sequenceIndex: number };
type HoldChallengeState = HoldChallenge & { holdingTime: number };
type SpamChallengeState = SpamChallenge & { pressesCount: number };

export type CombatState = {
  player: AnimatedEntity;
  enemy: AnimatedEntity;
  challenge: ChallengeState | null;
  challengeResult: ChallengeResult | null;
  turn: "player" | "enemy";
  turnPhase: TurnPhase | null;
  phaseElapsedTime: number;
};

const changeTurnPhase = (newPhase: TurnPhase) => {
  if (!combatState) return;
  combatState.turnPhase = newPhase;
  combatState.phaseElapsedTime = 0;
};

const resolveTurn = (
  turn: "player" | "enemy",
  enemy: AnimatedEntity,
  challengeResult: ChallengeResult,
) => {
  if (
    turn === "player" &&
    enemy.currentHealth !== undefined &&
    challengeResult === "won"
  ) {
    enemy.currentHealth = Math.max(
      0,
      enemy.currentHealth - PLAYER_ATTACK_DAMAGE,
    );
  } else if (turn === "enemy" && challengeResult === "lost") {
    const entityDef: EntityDef = ENTITY_DEFS[enemy.kind];
    const { combat } = entityDef;
    if (!combat) throw new Error(`${enemy.kind} must have combat defined`);
    playerStats.health = Math.max(0, playerStats.health - combat.attackDamage);
  }
};

export const updateCombat = (dt: number) => {
  if (!combatState) return;
  combatState.phaseElapsedTime += dt;
  const { player, enemy } = combatState;
  animateEntity(player, dt);
  animateEntity(enemy, dt);

  switch (combatState.turnPhase) {
    case "preparation":
      if (!combatState.challenge)
        combatState.challenge = generateChallenge(combatState.turn);

      if (combatState.phaseElapsedTime >= 0.8) changeTurnPhase("active");
      break;
    case "active": {
      if (!combatState.challenge) break;
      combatState.challengeResult = updateChallenge(dt, combatState.challenge);
      if (combatState.challengeResult !== "during") {
        changeTurnPhase("resolution");
        resolveTurn(combatState.turn, enemy, combatState.challengeResult);
      }

      break;
    }
    case "resolution":
      if (combatState.phaseElapsedTime >= 0.8) {
        if (playerStats.health === 0) {
          finishCombat();
          break;
        }
        if (enemy.currentHealth === 0) {
          finishCombat();
          break;
        }
        changeTurnPhase("recovery");
      }

      break;
    case "recovery":
      combatState.turn = combatState.turn === "player" ? "enemy" : "player";
      combatState.challenge = null;
      if (combatState.phaseElapsedTime >= 0.4) changeTurnPhase("preparation");
      break;
  }

  if (isActionPressed("leaveCombat")) finishCombat();
};

export type ReadonlyCombatState = {
  readonly player: Readonly<AnimatedEntity>;
  readonly enemy: Readonly<AnimatedEntity>;
  readonly challenge: Readonly<ChallengeState | null>;
  readonly turn: "player" | "enemy";
};

let combatState: CombatState | null = null;

export const generateChallenge = (turn: "enemy" | "player"): ChallengeState => {
  if (turn === "enemy") {
    return {
      timeLimit: 5,
      type: "spam",
      keys: ["KeyW"],
      requiredPresses: 3,
      elapsedTime: 0,
      pressesCount: 0,
    };
  } else {
    return {
      timeLimit: 10,
      type: "hold",
      keys: ["KeyW", "KeyA", "KeyD"],
      requiredHoldTime: 5,
      holdingTime: 0,
      elapsedTime: 0,
    };
  }
};

type ChallengeResult = "lost" | "won" | "during";

const updateSpamChallenge = (
  spamChallengeState: SpamChallengeState,
): ChallengeResult => {
  if (isKeyPressed(spamChallengeState.keys[0]))
    spamChallengeState.pressesCount += 1;

  if (spamChallengeState.pressesCount === spamChallengeState.requiredPresses)
    return "won";
  return "during";
};

const updateHoldChallenge = (
  dt: number,
  holdChallengeState: HoldChallengeState,
): ChallengeResult => {
  if (holdChallengeState.keys.every((key) => isKeyHeld(key)))
    holdChallengeState.holdingTime += dt;
  else {
    holdChallengeState.holdingTime = 0;
  }

  if (holdChallengeState.requiredHoldTime <= holdChallengeState.holdingTime)
    return "won";

  return "during";
};

const updateSequenceChallenge = (
  sequenceChallengeState: SequenceChallengeState,
): ChallengeResult => {
  const expectedKey =
    sequenceChallengeState.keys[sequenceChallengeState.sequenceIndex];

  if (isKeyPressed(expectedKey)) sequenceChallengeState.sequenceIndex += 1;

  if (
    sequenceChallengeState.sequenceIndex === sequenceChallengeState.keys.length
  )
    return "won";
  return "during";
};

export const updateChallenge = (
  dt: number,
  challengeState: ChallengeState,
): ChallengeResult => {
  challengeState.elapsedTime += dt;

  if (challengeState.timeLimit <= challengeState.elapsedTime) return "lost";

  if (challengeState.type === "spam")
    return updateSpamChallenge(challengeState);
  else if (challengeState.type === "hold")
    return updateHoldChallenge(dt, challengeState);
  else {
    return updateSequenceChallenge(challengeState);
  }
};

export const getCombatState = (): ReadonlyCombatState | null => {
  return combatState;
};
export const initiateCombat = (
  actor: AnimatedEntity,
  target: AnimatedEntity,
) => {
  if (combatState) return;

  combatState = {
    player: {
      ...target,
      facingDirection: "right",
      state: "idle",
      frameIndex: 0,
    },
    enemy: {
      ...actor,
      facingDirection: "left",
      state: "idle",
      frameIndex: 0,
    },
    challenge: null,
    challengeResult: null,
    turn: "player",
    turnPhase: "preparation",
    phaseElapsedTime: 0,
  };

  setGameScene("combat");
};

export const finishCombat = () => {
  combatState = null;
  setGameScene("exploration");
};
