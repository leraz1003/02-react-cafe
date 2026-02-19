// src/components/Product.tsx
// src/ClickCounter.tsx

interface ClickCounterProps {
  value: number;
  onUpdate: () => void;
}

export default function Product({ value, onUpdate }: ClickCounterProps) {
  return <button onClick={onUpdate}>Clicked: {value}</button>;
}
