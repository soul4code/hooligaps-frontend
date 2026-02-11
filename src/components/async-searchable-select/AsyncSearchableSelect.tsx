import clsx from "clsx";
import {
  AsyncPaginate,
  type AsyncPaginateProps,
} from "react-select-async-paginate";
import type { GroupBase } from "react-select";

const controlStyles =
  "rounded-lg px-[10px] py-[6px] border-gray-300 bg-white text-gray-900 placeholder-gray-500 focus:border-primary-500 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400 dark:focus:border-primary-500 dark:focus:ring-primary-500 border-1";
const placeholderStyles = "text-gray-500 pl-1 py-0.5";
const selectInputStyles = "pl-1 py-0.5";
const singleValueStyles = "text-sm dark:text-white";
const clearIndicatorStyles =
  "text-gray-500 rounded-md hover:bg-red-50 hover:text-red-800";
const indicatorSeparatorStyles = "mr-2 bg-gray-300";
const dropdownIndicatorStyles = "text-gray-500 rounded-md";
const menuStyles =
  "p-1 mt-2 border border-gray-200 bg-white rounded-lg dark:bg-gray-800 dark:text-white";
const groupHeadingStyles = "ml-3 mt-2 mb-1 text-gray-500 text-sm";
const optionStyles = {
  base: "hover:!cursor-pointer px-3 py-2 rounded !text-sm",
  focus: "bg-gray-100 active:bg-gray-200 dark:bg-gray-700 dark:text-gray-100",
  selected: "after:content-['✔'] after:ml-2 after:text-green-500 text-gray-500",
};
const noOptionsMessageStyles =
  "text-gray-500 p-2 bg-gray-50 border border-dashed border-gray-200 rounded-sm dark:bg-gray-800 dark:text-white";

const AsyncSearchableSelect = (
  props: AsyncPaginateProps<
    {
      label: string;
      value: string;
    },
    GroupBase<{
      label: string;
      value: string;
    }>,
    unknown,
    false
  >,
) => {
  return (
    <AsyncPaginate
      unstyled
      classNamePrefix="searchable-select"
      classNames={{
        control: () => controlStyles,
        placeholder: () => placeholderStyles,
        input: () => selectInputStyles,
        singleValue: () => singleValueStyles,
        clearIndicator: () => clearIndicatorStyles,
        indicatorSeparator: () => indicatorSeparatorStyles,
        dropdownIndicator: () => dropdownIndicatorStyles,
        menu: () => menuStyles,
        groupHeading: () => groupHeadingStyles,
        option: ({ isFocused, isSelected }) =>
          clsx(
            isFocused && optionStyles.focus,
            isSelected && optionStyles.selected,
            optionStyles.base,
          ),
        noOptionsMessage: () => noOptionsMessageStyles,
      }}
      {...props}
    />
  );
};

export default AsyncSearchableSelect;
