"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { ExhibitionActions } from "./exhibition-actions";

export function ExhibitionList({ data }: { data: any[] }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "CURRENT":
        return "bg-green-500 hover:bg-green-600";
      case "UPCOMING":
        return "bg-blue-500 hover:bg-blue-600";
      case "PAST":
        return "bg-slate-500 hover:bg-slate-600";
      default:
        return "";
    }
  };

  return (
    <div className="rounded-md border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Dates</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Venue</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center py-10">
                No exhibitions found.
              </TableCell>
            </TableRow>
          ) : (
            data.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="text-sm">
                  {format(new Date(item.startDate), "MMM yyyy")}
                  {item.endDate &&
                    ` — ${format(new Date(item.endDate), "MMM yyyy")}`}
                </TableCell>
                <TableCell className="font-medium">{item.title}</TableCell>
                <TableCell>
                  {item.venue}, {item.location}
                </TableCell>
                <TableCell>
                  <Badge className={getStatusColor(item.status)}>
                    {item.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <ExhibitionActions id={item.id} />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
