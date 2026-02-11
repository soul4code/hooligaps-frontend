import {
  Spinner,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";
import FilterHistory from "../components/filter-history/FilterHistory.tsx";
import { useLoaderData, useNavigation } from "react-router";
import type { IHistory } from "../models/history.ts";

const TablePage = () => {
  const data = useLoaderData<{ items: IHistory[]; total: number }>();
  const navigation = useNavigation();
  return (
    <div className="p-5">
      <FilterHistory />
      {navigation.state === "loading" ? (
        <div className="w-full flex items-center justify-center">
          <Spinner size="xl" />
        </div>
      ) : (
        <Table>
          <TableHead>
            <TableRow>
              <TableHeadCell>Дата</TableHeadCell>
              <TableHeadCell>Имя</TableHeadCell>
              <TableHeadCell>Фамилия</TableHeadCell>
              <TableHeadCell>Количество предыдущих</TableHeadCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data?.items?.map((item: IHistory) => {
              return (
                <TableRow key={item.id}>
                  <TableCell>{item.date}</TableCell>
                  <TableCell>{item.first_name}</TableCell>
                  <TableCell>{item.last_name}</TableCell>
                  <TableCell>{item.count}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      )}
      {data ? (
        <div className="text-green-400 pt-5">
          Общее число записей: {data?.total}
        </div>
      ) : null}
    </div>
  );
};

export default TablePage;
