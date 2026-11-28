import type { ButtonGameState } from "./hooks/useButtonGame";
import { FlipPhone } from "./phone/FlipPhone";

interface Props {
  game: ButtonGameState;
  time: string;
}

export function FlipPhoneContainer({ game, time }: Props) {
  return (
    <div className="arcade-phone-wrap">
      <FlipPhone game={game} time={time} />
    </div>
  );
}
