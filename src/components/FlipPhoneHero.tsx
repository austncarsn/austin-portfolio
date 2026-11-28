import type { CSSProperties } from "react";
import { FlipPhoneContainer } from "./heroPhone/FlipPhoneContainer";
import { useButtonGame } from "./heroPhone/hooks/useButtonGame";
import { useTime } from "./heroPhone/hooks/useTime";
import { PinballContainer } from "./heroPhone/PinballContainer";
import { SceneBackground } from "./heroPhone/SceneBackground";

export function FlipPhoneHero(): JSX.Element {
  const game = useButtonGame();
  const time = useTime();
  const { neon, shake } = game;

  return (
    <div
      className="arcade-split"
      style={{ "--phone-neon": neon } as CSSProperties}
    >
      <div className="arcade-panel arcade-panel--phone">
        <SceneBackground neon={neon} />
        <FlipPhoneContainer game={game} time={time} />
      </div>

      <div className="arcade-panel arcade-panel--pinball">
        <PinballContainer neon={neon} shake={shake} />
      </div>
    </div>
  );
}
