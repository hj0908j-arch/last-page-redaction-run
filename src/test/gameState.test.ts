import { describe, expect, it } from "vitest";
import { gameUIReducer, initialGameUIState } from "@/game/gameState";

const playing = gameUIReducer(initialGameUIState, { type: "startGame" });

describe("game UI reducer", () => {
  it("goes to gameover when hp reaches 0", () => {
    const s = gameUIReducer(playing, { type: "damage", amount: 5 });
    expect(s.hp).toBe(0);
    expect(s.gameState).toBe("gameover");
  });
  it("clamps the redaction gauge to 0–100", () => {
    expect(gameUIReducer(playing, { type: "setGauge", value: 150 }).redactionGauge).toBe(100);
    expect(gameUIReducer(playing, { type: "setGauge", value: -5 }).redactionGauge).toBe(0);
  });
  it("advances page on nextPage, returns to title after last page", () => {
    const p2 = gameUIReducer({ ...playing, gameState: "clear" }, { type: "nextPage" });
    expect(p2.page).toBe(2);
    expect(p2.gameState).toBe("playing");
    const end = gameUIReducer({ ...playing, page: 3, gameState: "clear" }, { type: "nextPage" });
    expect(end.gameState).toBe("title");
  });
});
