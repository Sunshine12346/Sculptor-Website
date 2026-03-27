// app/admin/page.tsx
import { StatsCards } from "@/components/admin/dashboard/stats-cards";
import { RecentMessages } from "@/components/admin/dashboard/recent-messages";
import { QuickActions } from "@/components/admin/dashboard/quick-actions";
import { Separator } from "@/components/ui/separator";
import prisma from "@/lib/services/prisma"; // Using your existing Prisma import

export const revalidate = 0;

async function getDashboardData() {
  try {
    // Direct Database Calls - The most reliable way in Next.js Server Components
    const [artworksCount, exhibitionsCount, messages] = await Promise.all([
      prisma.artwork.count(),
      prisma.exhibition.count(),
      prisma.message.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
      }),
    ]);

    const unreadMessagesCount = await prisma.message.count({
      where: { read: false },
    });

    return {
      stats: {
        artworks: artworksCount,
        exhibitions: exhibitionsCount,
        messages: messages.length,
        unreadMessages: unreadMessagesCount,
      },
      recentMessages: messages,
    };
  } catch (error) {
    console.error("Dashboard DB Error:", error);
    return {
      stats: { artworks: 0, exhibitions: 0, messages: 0, unreadMessages: 0 },
      recentMessages: [],
    };
  }
}

export default async function AdminDashboard() {
  const { stats, recentMessages } = await getDashboardData();

  return (
    <div className="flex-1 space-y-8 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <QuickActions />
      </div>
      <Separator />
      <StatsCards stats={stats} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4">
          <div className="rounded-xl border bg-card p-6 h-[300px] flex items-center justify-center text-muted-foreground">
            Overview Chart Placeholder
          </div>
        </div>
        <div className="col-span-3">
          <RecentMessages messages={recentMessages} />
        </div>
      </div>
    </div>
  );
}
