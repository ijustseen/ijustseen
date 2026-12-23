export default function Monogram({
  width,
  color = 'currentColor',
}: {
  width: number;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 44 32"
      width={width}
      height={Math.round((width * 32) / 44)}
      aria-hidden="true"
      fill={color}
    >
      <path d="M0 29 15 3h6l5 26h-6l-3.3-18L6.8 29zM26 3h18l-3.1 5.5H27zm2 10.25h12l-3.1 5.5H29zM30 23.5h11L38 29h-7z" />
    </svg>
  );
}
