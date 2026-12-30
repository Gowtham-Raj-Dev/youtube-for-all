import { Link } from "react-router";
import { APP_NAME } from "../config";
import ContactPanel from "../components/ContactPanel";
import { SiteFooter, SiteHeader } from "../components/Site";

const EMAIL = "support@codelove.in";

export default function Contact() {
  return (
    <div className="flex min-h-dvh flex-col pt-16">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-14 sm:px-6">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Contact</h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          Questions, bugs, feature ideas or a problem with a scheduled upload? We read every message and usually reply within 1–2 days.
        </p>
        <div className="mt-8 rounded-2xl border border-line bg-card p-5 sm:p-8">
          <ContactPanel
            site="utubeflow.codelove.in"
            email={EMAIL}
            accent="#10b981"
            accentInk="#041b12"
            bugHint="Your channel name, the video title and the time it was scheduled, and the error you saw."
          />
        </div>
        <div className="mt-10 max-w-3xl space-y-5 leading-relaxed text-muted [&_b]:text-fg">
          <p><b>Data and privacy:</b> to delete your data, use Settings → “Delete all my data”, or write to us. The <Link to="/privacy" className="text-fg underline underline-offset-4">Privacy Policy</Link> explains what we store.</p>
          <p><b>Copyright or abuse:</b> if someone is using {APP_NAME} to upload your work or to spam, write to us with the YouTube links and we will act quickly.</p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
