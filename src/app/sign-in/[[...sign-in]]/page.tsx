import { SignIn } from "@clerk/nextjs";
import { Container } from "@/components/ui";

export default function SignInPage() {
  return (
    <div className="bg-ink py-16">
      <Container className="flex justify-center">
        <SignIn />
      </Container>
    </div>
  );
}
