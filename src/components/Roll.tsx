/** Text that rolls up to a copy of itself on hover. Use inside a `.roll` element. */
export function RollText({ children }: { children: string }) {
  return <span data-text={children}>{children}</span>;
}
