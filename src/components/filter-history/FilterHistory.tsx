import { Button, Label, TextInput } from "flowbite-react";
import FilterSelect from "../filter-select/FilterSelect.tsx";
import { useCallback, useState } from "react";
import { useRevalidator, useSearchParams } from "react-router";

const FilterHistory = () => {
  const [searchParams, setUrlParams] = useSearchParams();
  const [date, setDate] = useState(searchParams.get("date") || "");
  const [firstName, setFirstName] = useState(
    searchParams.get("first_name") || "",
  );
  const [lastName, setLastName] = useState(searchParams.get("last_name") || "");
  const { revalidate } = useRevalidator();

  const handleLoad = useCallback(async () => {
    const newParams = {
      date,
    } as {
      date: string;
      first_name?: string;
      last_name?: string;
    };
    if (firstName) {
      newParams.first_name = firstName;
    }
    if (lastName) {
      newParams.last_name = lastName;
    }
    setUrlParams({
      ...newParams,
    });
    // await revalidate();
  }, [date, firstName, lastName, revalidate, searchParams, setUrlParams]);

  return (
    <div className="flex gap-2 py-5 items-end">
      <Label>
        Дата
        <TextInput
          type="date"
          value={date as string}
          onChange={(e) => {
            setDate(e.target.value);
          }}
        />
      </Label>
      <FilterSelect
        initialValue={firstName}
        loadUrl="/first-names"
        label="Имя"
        onChange={(value: string | null) => {
          setFirstName(value || "");
        }}
      />
      <FilterSelect
        initialValue={lastName}
        loadUrl="/last-names"
        label="Фамилия"
        onChange={(value: string | null) => {
          setLastName(value || "");
        }}
      />
      <Button disabled={!date} onClick={handleLoad}>
        Показать
      </Button>
    </div>
  );
};

export default FilterHistory;
