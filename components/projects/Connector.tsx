interface ConnectorProps {
  readonly from: string;
  readonly to: string;
  readonly label?: string;
}

export function Connector({ from, to, label }: ConnectorProps) {
  return (
    <span
      className="system-connector"
      aria-hidden="true"
      data-from={from}
      data-to={to}
      title={label}
    >
      <svg viewBox="0 0 80 18" focusable="false">
        <path d="M1 9H72" pathLength="1" vectorEffect="non-scaling-stroke" />
        <path
          d="m66 3 7 6-7 6"
          pathLength="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}
