import { isSubscribed } from "@/lib/daily/subscription";
import { BellIcon } from "./icons";
import { SubscribeButton, UnsubscribeButton } from "./subscription-buttons";

/** Header control: subscribe when anonymous, status + unsubscribe otherwise. */
export async function SubscriptionStatus() {
  if (!(await isSubscribed())) {
    return (
      <SubscribeButton size="sm" variant="ghost">
        <BellIcon className="size-5" />
        Subscribe
      </SubscribeButton>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <span className="hidden items-center gap-1.5 text-muted-foreground text-sm sm:flex">
        <BellIcon className="size-5" />
        Subscribed
      </span>
      <UnsubscribeButton size="sm" variant="outline">
        Unsubscribe
      </UnsubscribeButton>
    </div>
  );
}
