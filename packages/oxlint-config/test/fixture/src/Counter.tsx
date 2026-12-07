function useCount(): number {
  return 1;
}

export function Counter({ visible }: { visible: boolean }): number {
  if (visible) {
    return useCount();
  }
  return 0;
}
