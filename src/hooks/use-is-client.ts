import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/**
 * true somente após a hidratação no navegador. Usa `useSyncExternalStore`
 * (não `useEffect` + `setState`) porque essa é a forma que o React trata
 * como parte do processo de hidratação em vez de um re-render adicional —
 * checar `typeof document`/`typeof window` direto no corpo do componente
 * causa erro de hidratação (o valor já é diferente na primeira renderização
 * do cliente, antes da hidratação terminar).
 */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}
