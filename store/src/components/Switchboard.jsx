import { useState } from "react";
import {
  BUGS,
  isBugOn,
  isLockedOn,
  setBug,
  countBugsOn,
  turnOffAllBugs,
} from "../bugs/bugs.js";

function Switchboard() {
  const [isOpen, setIsOpen] = useState(false);
  const bugsOn = countBugsOn();

  // Flip a switch, then reload so the whole store picks up the change
  function handleFlip(id, turnOn) {
    setBug(id, turnOn);
    window.location.reload();
  }

  function handleAllOff() {
    turnOffAllBugs();
    window.location.reload();
  }

  return (
    <div className="switchboard">
      {isOpen && (
        <section
          className="switchboard-panel"
          data-testid="switchboard-panel"
          aria-label="Bug Switchboard"
        >
          <h2 className="switchboard-title">🎛️ Bug Switchboard</h2>
          <p className="switchboard-subtitle">
            Flip a switch to plant a bug 😈
          </p>

          <ul className="bug-list">
            {BUGS.map((bug) => {
              const on = isBugOn(bug.id);
              const locked = isLockedOn(bug.id);

              return (
                <li
                  className={on ? "bug-row bug-row-on" : "bug-row"}
                  key={bug.id}
                >
                  <div>
                    <p className="bug-name">
                      {bug.emoji} {bug.name}
                    </p>
                    <p className="bug-description">{bug.description}</p>
                    {locked && (
                      <p className="bug-locked">🔒 Turned on by VITE_BUGS</p>
                    )}
                  </div>
                  <label className="switch">
                    <input
                      type="checkbox"
                      role="switch"
                      data-testid={`bug-switch-${bug.id}`}
                      aria-label={bug.name}
                      checked={on}
                      disabled={locked}
                      onChange={(event) =>
                        handleFlip(bug.id, event.target.checked)
                      }
                    />
                    <span className="slider" />
                  </label>
                </li>
              );
            })}
          </ul>

          <button
            className="small-button all-off"
            data-testid="bugs-all-off"
            onClick={handleAllOff}
          >
            Turn all bugs off
          </button>
        </section>
      )}

      <button
        className={
          bugsOn > 0 ? "switchboard-toggle has-bugs" : "switchboard-toggle"
        }
        data-testid="switchboard-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        🎛️{" "}
        {bugsOn > 0
          ? `${bugsOn} bug${bugsOn === 1 ? "" : "s"} on`
          : "Switchboard"}
      </button>
    </div>
  );
}

export default Switchboard;
