"use client";

import { useState } from "react";

type DropdownProps = {
  label?: string;
  difficulties: string[];
  defaultValue?: string;
  onChange?: (value: string) => void;
};

export default function Dropdown({
  label = "Difficulty",
  difficulties,
  defaultValue,
  onChange,
}: DropdownProps) {
  const initial = defaultValue ?? (difficulties.length > 0 ? difficulties[0] : "");
  const [selected, setSelected] = useState<string>(initial);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSelected(value);
    onChange?.(value);
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <select
        className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={selected}
        onChange={handleChange}
      >
        {difficulties.map((diff) => (
          <option key={diff} value={diff}>
            {diff}
          </option>
        ))}
      </select>
    </div>
  );
}


