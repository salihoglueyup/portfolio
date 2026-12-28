type Props = Omit<React.ComponentProps<"input">, "type" | "value" | "min" | "max" | "onChange"> & {
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
};

/** Hesaplayıcı kaydırıcısı: köşeli tutamaç, seçilen yere kadar dolan ince çizgi (app/globals.css, .kaydirici) */
export function Kaydirici({ value, min, max, onChange, ...props }: Props) {
  return (
    <input
      {...props}
      type="range"
      min={min}
      max={max}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="kaydirici mt-1 w-full"
      style={{ "--dolu": (value - min) / (max - min) } as React.CSSProperties}
    />
  );
}
