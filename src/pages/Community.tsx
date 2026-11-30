import CommunityBoard from "../components/CommunityBoard";
import { SiteFooter, SiteHeader } from "../components/Site";

export default function Community() {
  return (
    <div className="flex min-h-dvh flex-col pt-16">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        <CommunityBoard
          site="utubeflow.codelove.in"
          siteName="UTubeFlow"
          subtitle="Suggest YouTube scheduling features, Shorts autopilot improvements, Drive sync ideas, or report upload issues. Replies from Gowtham appear right here."
          topics={["Autopilot Scheduler", "Bulk Upload", "Google Drive Sync", "Shorts Cutter", "YouTube Quota"]}
          placeholder="What feature or improvement would help automate your YouTube channel better?"
          theme="auto"
          accent="#10b981"
          accentInk="#041b12"
        />
      </main>
      <SiteFooter />
    </div>
  );
}
