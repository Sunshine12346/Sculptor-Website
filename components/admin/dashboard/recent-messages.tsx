import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function RecentMessages({ messages }: { messages: any[] }) {
  return (
    <Card className="col-span-3">
      <CardHeader>
        <CardTitle>Recent Messages</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className="flex items-center justify-between border-b pb-2"
            >
              <div>
                <p className="text-sm font-medium leading-none">{m.name}</p>
                <p className="text-xs text-muted-foreground">{m.email}</p>
              </div>
              {!m.read && <Badge variant="destructive">New</Badge>}
            </div>
          ))}
          {messages.length === 0 && (
            <p className="text-sm text-muted-foreground">No recent messages.</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
