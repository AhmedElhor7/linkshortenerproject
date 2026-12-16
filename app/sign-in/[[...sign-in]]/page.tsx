import { SignIn } from "@clerk/nextjs";
import { Suspense } from "react";
import { AuroraBackground } from "@/components/motion/aurora-background";

export default function SignInPage() {
  return (
    <div className="relative isolate flex flex-1 items-center justify-center py-12">
      <AuroraBackground />
      <Suspense>
        <SignIn />
      </Suspense>
    </div>
  );
}
