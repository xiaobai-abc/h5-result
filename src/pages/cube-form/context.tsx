import { createContext } from "react";

interface ContentValue {
  cubeId: string;
}

const cubeContext = createContext<ContentValue | null>(null);

export { cubeContext };
