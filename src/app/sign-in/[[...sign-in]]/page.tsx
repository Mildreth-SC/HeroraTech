import { SignIn } from "@clerk/nextjs";
import { Container } from "@/components/ui";

export const dynamic = "force-dynamic";

export default function SignInPage() {
  return (
    <div className="bg-ink py-16">
      <Container className="flex justify-center">
        <SignIn
          routing="path"
          path="/sign-in"
          signUpUrl="/sign-up"
          fallbackRedirectUrl="/dashboard"
          forceRedirectUrl="/dashboard"
        />
      </Container>
    </div>
  );
}
