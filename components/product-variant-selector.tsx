"use client";

import { Dispatch, SetStateAction } from "react";

import { Badge } from "@/components/ui/badge";
import { logoTechniques, productColors, productSizes } from "@/lib/data/products";
import { ProductVariantOption } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ProductVariantSelector({
  value,
  onChange,
}: {
  value: ProductVariantOption;
  onChange: Dispatch<SetStateAction<ProductVariantOption>>;
}) {
  return (
    <div className="space-y-6">
      <VariantGroup
        label="Tamaño"
        options={productSizes}
        selected={value.size}
        onSelect={(option) => onChange((current) => ({ ...current, size: option }))}
      />
      <VariantGroup
        label="Color"
        options={productColors}
        selected={value.color}
        onSelect={(option) => onChange((current) => ({ ...current, color: option }))}
      />
      <VariantGroup
        label="Técnica de logo"
        options={logoTechniques}
        selected={value.logoTechnique}
        onSelect={(option) => onChange((current) => ({ ...current, logoTechnique: option }))}
      />
    </div>
  );
}

function VariantGroup<T extends string>({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string;
  options: readonly T[];
  selected: T;
  onSelect: (option: T) => void;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-ink">{label}</span>
        <Badge className="bg-transparent">{selected}</Badge>
      </div>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onSelect(option)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition-colors",
              selected === option
                ? "border-transparent bg-ink text-ivory"
                : "border-[rgba(24,20,17,0.12)] bg-white/70 text-concrete hover:text-ink",
            )}
            aria-pressed={selected === option}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
