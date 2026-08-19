import { SignUp } from "@clerk/nextjs";
import { Container } from "@/components/ui";

export const dynamic = "force-dynamic";

export default function SignUpPage() {
  return (
    <div className="bg-ink py-16">
      <Container className="flex justify-center">
        <SignUp
          routing="path"
          path="/sign-up"
          signInUrl="/sign-in"
          fallbackRedirectUrl="/onboarding"
          forceRedirectUrl="/onboarding"
        />
      </Container>
    </div>
  );
}
