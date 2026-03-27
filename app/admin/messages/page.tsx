import prisma from "@/lib/services/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

export default async function MessagesPage() {
  const messages = await prisma.message.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="p-8 space-y-6">
      <h2 className="text-3xl font-bold tracking-tight">Inbox</h2>
      <div className="grid gap-4">
        {messages.length === 0 && (
          <p className="text-muted-foreground">No messages yet.</p>
        )}
        {messages.map((msg) => (
          <Card
            key={msg.id}
            className={msg.read ? "opacity-60" : "border-l-4 border-l-blue-500"}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-bold">
                {msg.subject || "No Subject"}
              </CardTitle>
              <Badge variant={msg.read ? "outline" : "default"}>
                {msg.read ? "Read" : "New"}
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-muted-foreground mb-4">
                From:{" "}
                <span className="text-foreground font-medium">{msg.name}</span>{" "}
                ({msg.email})
                <br />
                Sent: {format(new Date(msg.createdAt), "PPP p")}
              </div>
              <p className="text-sm whitespace-pre-wrap bg-muted p-4 rounded-md italic">
                "{msg.body}"
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
