import { HeaderBar } from "@/components/header-bar";
import { currentUser } from "@/lib/session";
import { btc } from "@/lib/money";

export async function SiteHeader() {
  const user = await currentUser().catch(() => null);
  return <HeaderBar user={user ? { name: user.name, balance: btc(user.balanceBtc) } : null} />;
}
