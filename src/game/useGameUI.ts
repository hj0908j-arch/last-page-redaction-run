import { useMemo, useReducer } from "react";
import { gameUIReducer, initialGameUIState } from "./gameState";

/** UI state hook. Wire your game engine to these actions. */
export function useGameUI() {
  const [state, dispatch] = useReducer(gameUIReducer, initialGameUIState);
  const actions = useMemo(
    () => ({
      startGame: () => dispatch({ type: "startGame" }),
      damage: (amount = 1) => dispatch({ type: "damage", amount }),
      heal: (amount = 1) => dispatch({ type: "heal", amount }),
      setGauge: (value: number) => dispatch({ type: "setGauge", value }),
      clearStage: () => dispatch({ type: "clearStage" }),
      gameOver: () => dispatch({ type: "gameOver" }),
      nextPage: () => dispatch({ type: "nextPage" }),
      restart: () => dispatch({ type: "restart" }),
    }),
    [],
  );
  return { state, actions };
}
export type GameUIActions = ReturnType<typeof useGameUI>["actions"];
