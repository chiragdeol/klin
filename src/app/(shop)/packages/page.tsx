import type { Metadata } from "next";
import { PackageDashboard } from "@/components/package-dashboard";
import { listOrders, listPackages, listRecent, listStats, minedEuroTotal } from "@/lib/db";
import { currentUser } from "@/lib/session";

export const metadata: Metadata = { title: "Your one-click crypto mining solution" };

export default async function PackagesPage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string }>;
}) {
  const params = await searchParams;
  const user = await currentUser().catch(() => null);
  const [packages, stats, minedEur, recent, orders] = await Promise.all([
    listPackages().catch(() => []),
    listStats().catch(() => []),
    minedEuroTotal().catch(() => 0),
    listRecent().catch(() => []),
    user ? listOrders(user.id).catch(() => []) : Promise.resolve([]),
  ]);

  if (packages.length === 0) {
    return (
      <p className="mx-auto max-w-xl px-4 py-16 text-sm">
        The package catalog is empty or MySQL is not connected. Import schema.sql and set the MYSQL_* variables.
      </p>
    );
  }

  return (
    <PackageDashboard
      packages={packages}
      stats={stats}
      minedEur={minedEur}
      recent={recent}
      user={user}
      orders={orders}
      initialPackageId={params.package}
    />
  );
}
