import { SignUp } from "@clerk/nextjs";
import { Container } from "@/components/ui";

export default function SignUpPage() {
  return (
    <div className="bg-ink py-16">
      <Container className="flex justify-center">
        <SignUp />
      </Container>
    </div>
  );
}
