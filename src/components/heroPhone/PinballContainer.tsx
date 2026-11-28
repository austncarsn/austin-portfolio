import { useState } from "react";
import { PinballMachine } from "./pinball/PinballMachine";

interface Props {
  neon: string;
  shake: boolean;
}

export function PinballContainer({ neon, shake }: Props) {
  const [active, setActive] = useState(false);

  return (
    <div
      className="arcade-pinball-wrap"
      data-shake={shake ? "true" : "false"}
      tabIndex={0}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      onClick={() => setActive(true)}
    >
      <PinballMachine neon={neon} enabled={active} />
    </div>
  );
}
