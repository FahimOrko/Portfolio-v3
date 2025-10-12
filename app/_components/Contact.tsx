import { FooterEmailButton } from "./_ui/_buttons/FooterEmailButton";
import { FooterGithubButton } from "./_ui/_buttons/FooterGithubButton";
import { FooterLinkdinButton } from "./_ui/_buttons/FooterLinkdinButton";
import FooterImageBox from "./_ui/FooterImageBox";
import { FooterTextBox } from "./_ui/FooterTextBox";

export default function Contact() {
  return (
    <footer
      id="contact"
      className="h-screen text-stone-400 relative select-none bg-primary-950 overflow-hidden"
    >
      {/* Info container  */}
      <div className="flex flex-col gap-6 lg:gap-12 w-full h-fit absolute inset-0 items-center justify-start p-responsive m-responsive-t-big z-20">
        <FooterTextBox />
        <div className="flex flex-col md:flex-row gap-6 lg:gap-12 items-center">
          <FooterImageBox />

          <div className="flex flex-col justify-center gap-4 md:gap-8">
            <FooterEmailButton />
            <FooterLinkdinButton />
            <FooterGithubButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
