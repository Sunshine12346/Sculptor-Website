import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Palette, Calendar, MessageSquare, Bell } from "lucide-react";

export function StatsCards({ stats }: { stats: any }) {
  const items = [
    { title: "Total Artworks", value: stats.artworks, icon: Palette },
    { title: "Exhibitions", value: stats.exhibitions, icon: Calendar },
    { title: "Total Messages", value: stats.messages, icon: MessageSquare },
    {
      title: "Unread",
      value: stats.unreadMessages,
      icon: Bell,
      color: "text-red-500",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <Card key={item.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
            <item.icon
              className={`h-4 w-4 text-muted-foreground ${item.color}`}
            />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{item.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
