import { profile, type Copy } from "@/lib/content";

export function Footer({ t }: { t: Copy }) {
  return (
    <footer className="border-t border-line py-6.5">
      <div className="mx-auto flex max-w-[1080px] flex-wrap items-center justify-between gap-4 px-6 text-[13px] text-muted">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="flex items-center gap-1.5 font-mono">
          {t.footer.builtWith}
          <span>Next.js</span>·<span>S3</span>·<span>CloudFront</span>·
          <span>Terraform</span>
        </span>
      </div>
    </footer>
  );
}
