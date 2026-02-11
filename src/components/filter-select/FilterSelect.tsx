import React, { useCallback, useState } from "react";
import AsyncSearchableSelect from "../async-searchable-select/AsyncSearchableSelect.tsx";
import axios from "axios";
import type { OptionsOrGroups } from "react-select";
import { Label } from "flowbite-react";
import type { GroupBase } from "react-select";

interface FilterSelectProps {
  loadUrl: string;
  label: string;
  initialValue?: string;
  onChange: (value: string | null) => void;
}

const FilterSelect: React.FC<FilterSelectProps> = ({
  loadUrl,
  label,
  initialValue,
  onChange,
}) => {
  const [value, setValue] = useState<{
    label: string;
    value: string;
  } | null>(initialValue ? { label: initialValue, value: initialValue } : null);

  const loadOptions = useCallback(
    async (
      search: string,
      loadedOptions: OptionsOrGroups<
        {
          label: string;
          value: string;
        },
        GroupBase<{
          label: string;
          value: string;
        }>
      >,
    ) => {
      const params = new URLSearchParams({ search });
      const resp = await axios
        .get<{
          items: string[];
          total: number;
        }>(`/api${loadUrl}?${params.toString()}`)
        .then((response) => {
          return {
            items: response?.data.items.map((item: string) => {
              return { label: item, value: item };
            }),
            total: response?.data.total,
          };
        });

      const options = [...resp.items, ...loadedOptions];
      return {
        options,
        hasMore: options.length < resp.total,
      };
    },
    [loadUrl],
  );

  return (
    <Label>
      {label}
      <AsyncSearchableSelect
        className="min-w-60"
        loadOptions={loadOptions}
        value={value}
        isSearchable
        maxMenuHeight={200}
        isClearable
        onChange={(v: { label: string; value: string } | null) => {
          setValue(v);
          onChange(v?.value || null);
        }}
        placeholder={`Выберите ${label.toLowerCase()}...`}
        loadingMessage={() => "Загрузка..."}
      />
    </Label>
  );
};
export default FilterSelect;
