export const levels = ["debug", "info", "error"];

export const wrapped = [
  "debug", "info",
];

export const colors = {
  brand:           "#dcf8d5",
  brandForeground: "#1f1d1a",
};

export const single = 'single';

export function Total({ count }: { count: number }): unknown {
  return (
    <p
      className="total"
    >Total: {count} pcs
    </p>
  );
}
