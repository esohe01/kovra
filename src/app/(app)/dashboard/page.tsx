import { DemoNotice } from "@/components/auth/auth-page";
import { OverviewDashboard } from "@/components/dashboard/overview-dashboard";
import { formatDate } from "@/lib/dates";

export default function DashboardPage() {
  return (
    <main className="dashboard-page">
      <DemoNotice />
      <OverviewDashboard today={formatDate(new Date())} nowMs={new Date().getTime()} />
    </main>
  );
}
