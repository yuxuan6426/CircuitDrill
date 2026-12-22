import {
  createContext,
  useContext,
  useState,
  useRef,
  type ReactNode,
} from "react";
import { load, STORAGE, type State } from "./core";
import { writeIfCurrent, describeSaveError } from "./progress";
const Context = createContext<{
  state: State;
  update: (fn: (s: State) => State, recover?: boolean) => void;
  error: string;
  damagedRaw: string | null;
  clearDamaged: () => void;
}>(null!);
export function Store({ children }: { children: ReactNode }) {
  const [loaded] = useState(load);
  const [state, set] = useState(loaded.state);
  const [error, setError] = useState(loaded.error);
  const [blocked, setBlocked] = useState(!!loaded.error);
  const seen = useRef(loaded.raw);
  const damagedRaw =
    blocked && typeof loaded.raw === "string" ? loaded.raw : null;
  function save(raw: string) {
    seen.current = writeIfCurrent(localStorage, STORAGE, seen.current, raw);
    setBlocked(false);
    setError("");
  }
  function clearDamaged() {
    if (damagedRaw === null) return;
    try {
      writeIfCurrent(localStorage, STORAGE, damagedRaw, null);
      location.reload();
    } catch (e) {
      setError(describeSaveError(e));
    }
  }
  function update(fn: (s: State) => State, recover = false) {
    const value = fn(state);
    try {
      if (blocked && !recover) throw Error(loaded.error);
      save(JSON.stringify(value));
    } catch (e) {
      setError(describeSaveError(e));
    }
    // Keep the unsaved draft available for an explicit backup.
    set(value);
  }
  return (
    <Context.Provider
      value={{ state, update, error, damagedRaw, clearDamaged }}
    >
      {children}
    </Context.Provider>
  );
}
export const useStore = () => useContext(Context);
