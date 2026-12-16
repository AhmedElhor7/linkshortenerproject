import { SignUp } from "@clerk/nextjs";
import { Suspense } from "react";
import { AuroraBackground } from "@/components/motion/aurora-background";

export default function SignUpPage() {
  return (
    <div className="relative isolate flex flex-1 items-center justify-center py-12">
      <AuroraBackground />
      <Suspense>
        <SignUp />
      </Suspense>
    </div>
  );
}
