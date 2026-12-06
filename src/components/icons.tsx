export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      {diagonal ? (
        <path d="M6 18 18 6M8 6h10v10" />
      ) : (
        <path d="M3 12h17m-7-7 7 7-7 7" />
      )}
    </svg>
  );
}

const elevations = [
  'M7 48V19h34v29M4 48h40M13 26h8v8h-8zm14 0h8v8h-8zm-14 13h8v9h-8zm14 0h8v9h-8zM7 19l17-8 17 8',
  'M5 48h39M10 48V25L25 12l15 13v23M20 48V34h10v14M13 27h8m8 0h8M25 8l20 18M25 8 5 26',
  'M5 48h40M9 48V12h31v36M7 12h35M14 19h7v7h-7zm14 0h7v7h-7zm-14 13h7v7h-7zm14 0h7v7h-7zM21 48v-5h7v5',
  'M4 48h42M8 48V15h34v33M7 15h36M13 20h8v8h-8zm16 0h8v8h-8zM6 34h38M10 34l-3 5h36l-3-5M14 39v9m14-9v9m8-9v9',
  'M3 48h44M7 48V25l9-9 8 9v23m0 0V15l10-8 10 8v33M11 31h8m-8 7h8m10-15h9m-9 8h9m-9 8h9',
];

export function Elevation({ index }: { index: number }) {
  return (
    <svg
      width="52"
      height="52"
      viewBox="0 0 50 55"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
    >
      <path d={elevations[index]} />
    </svg>
  );
}

export function Check() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}
