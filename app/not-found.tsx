import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-background px-4 text-foreground">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-muted-foreground">Page not found.</p>
      <Link href="/">
        <Button className="bg-primary text-primary-foreground transition-all duration-200 hover:scale-105">
          Back to Home
        </Button>
      </Link>
    </div>
  );
}
