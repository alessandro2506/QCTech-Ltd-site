"use client";

type Props = {
  label: string;
  className?: string;
};

export function QuantisOpenButton({ label, className }: Props) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        window.dispatchEvent(new CustomEvent("quantis:open"));
      }}
    >
      {label}
    </button>
  );
}
