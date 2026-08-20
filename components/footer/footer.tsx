import Link from "next/link";
import Image from "next/image";
import { company } from "@/data/company";
import { footerLinks, paymentMethods } from "@/data/navigation";
import { Container } from "@/components/ui/container";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="bg-dark text-white">
      <Container className="py-14 md:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-7">
          <div className="lg:col-span-2">
            <Image
              src="/logo/logo-white.svg"
              alt={company.name}
              width={200}
              height={40}
              className="mb-4 h-10 w-auto"
            />
            <p className="max-w-sm text-sm leading-relaxed text-white/65">{company.description}</p>
            <div className="mt-6 space-y-1 text-sm text-white/70">
              <p className="font-medium text-white">{company.name}</p>
              <a href={`mailto:${company.email}`} className="block transition-colors hover:text-secondary">
                {company.email}
              </a>
              <p>
                {company.address.street}
                <br />
                {company.address.city}, {company.address.state} {company.address.zip}
              </p>
            </div>
          </div>

          {(
            [
              ["Shop", footerLinks.shop],
              ["Discover", footerLinks.discover],
              ["Support", footerLinks.support],
              ["Policies", footerLinks.policies],
              ["Company", footerLinks.company],
            ] as const
          ).map(([title, links]) => (
            <div key={title}>
              <h3 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-white">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/65 transition-colors hover:text-secondary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>

      <Separator className="bg-white/10" />

      <Container className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
        <p className="text-sm text-white/50">{company.copyright}</p>
        <div className="flex items-center gap-2">
          {paymentMethods.map((method) => (
            <Image key={method.name} src={method.icon} alt={method.name} width={40} height={28} />
          ))}
        </div>
      </Container>
    </footer>
  );
}
