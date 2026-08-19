import type { Metadata } from "next";
import { JetBrains_Mono, Outfit, Space_Grotesk } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { ConditionalChrome } from "@/components/conditional-chrome";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const display = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "HERORA TECH — She Learns. She Builds. She Leads.",
    template: "%s · HERORA TECH",
  },
  description:
    "Plataforma de talento tecnológico femenino. Formamos mujeres en IA, programación, datos y ciberseguridad, las conectamos con proyectos reales y con empresas. Nace en Manta, Ecuador.",
};

export const dynamic = "force-dynamic";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${outfit.variable} ${display.variable} ${mono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-cream text-ink" suppressHydrationWarning>
        <ClerkProvider
          signInUrl="/sign-in"
          signUpUrl="/sign-up"
          signInFallbackRedirectUrl="/dashboard"
          signUpFallbackRedirectUrl="/onboarding"
          allowedRedirectOrigins={[
            "https://herora-tech.vercel.app",
            "http://localhost:3000",
          ]}
          appearance={{
            variables: { colorPrimary: "#6d28ff" },
          }}
        >
          <ConditionalChrome header={<SiteHeader />} footer={<SiteFooter />}>
            {children}
          </ConditionalChrome>
        </ClerkProvider>
      </body>
    </html>
  );
}
