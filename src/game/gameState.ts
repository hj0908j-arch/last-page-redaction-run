export type GameState = "title" | "playing" | "clear" | "gameover";

export interface GameUIState {
  gameState: GameState;
  hp: number;
  maxHp: number;
  redactionGauge: number; // 0–100
  page: number;
  totalPages: number;
}

export type GameUIAction =
  | { type: "startGame" }
  | { type: "damage"; amount?: number }
  | { type: "heal"; amount?: number }
  | { type: "setGauge"; value: number }
  | { type: "clearStage" }
  | { type: "gameOver" }
  | { type: "nextPage" }
  | { type: "restart" };

export const initialGameUIState: GameUIState = {
  gameState: "title",
  hp: 5,
  maxHp: 5,
  redactionGauge: 0,
  page: 1,
  totalPages: 3,
};

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export function gameUIReducer(state: GameUIState, action: GameUIAction): GameUIState {
  switch (action.type) {
    case "startGame":
      return { ...initialGameUIState, gameState: "playing" };
    case "damage": {
      const hp = clamp(state.hp - (action.amount ?? 1), 0, state.maxHp);
      return { ...state, hp, gameState: hp === 0 ? "gameover" : state.gameState };
    }
    case "heal":
      return { ...state, hp: clamp(state.hp + (action.amount ?? 1), 0, state.maxHp) };
    case "setGauge":
      return { ...state, redactionGauge: clamp(action.value, 0, 100) };
    case "clearStage":
      return { ...state, gameState: "clear" };
    case "gameOver":
      return { ...state, gameState: "gameover" };
    case "nextPage":
      if (state.page >= state.totalPages) return { ...initialGameUIState };
      return { ...state, page: state.page + 1, gameState: "playing", hp: state.maxHp, redactionGauge: 0 };
    case "restart":
      return { ...state, gameState: "playing", hp: state.maxHp, redactionGauge: 0 };
  }
}
