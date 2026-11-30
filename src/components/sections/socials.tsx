import SectionWrapper from "../wrappers/section-wrapper";
import SectionHeader from "../reusables/section-header";
import { Button } from "../ui/button";
import Link from "next/link";
import {
  SiFacebook,
  SiLinkedin,
  SiInstagram,
  SiX,
  SiGmail,
  SiGithub,
} from "@icons-pack/react-simple-icons";
import { getServerLocale } from "@/lib/i18n-server";
import { getDictionary } from "@/content/locales";

const socialMeta = [
  { icon: SiGithub, url: "https://github.com/tyzrex" },
  { icon: SiInstagram, url: "https://www.instagram.com/sulav_baral_58/" },
  { icon: SiLinkedin, url: "https://www.linkedin.com/in/sulav-baral/" },
  { icon: SiX, url: "https://twitter.com/tyzrex07" },
  { icon: SiFacebook, url: "https://www.facebook.com/sulav.baral.58/" },
  { icon: SiGmail, url: "mailto:sulavbaral58@gmail.com" },
];

export default function Socials() {
  const t = getDictionary(getServerLocale());

  return (
    <SectionWrapper>
      <SectionHeader title={t.socials.title} />

      <div>
        <p className="section-p-typography mb-12 text-left">
          {t.socials.intro}
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {t.socials.items.map((social, index) => {
            const meta = socialMeta[index];
            const Icon = meta.icon;
            return (
              <Link
                key={social.name}
                href={meta.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="group bg-white dark:bg-transparent border rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:border-accent-red/50">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-accent-red/10 rounded-full flex items-center justify-center group-hover:bg-accent-red/20 transition-colors">
                      <Icon size={20} className="text-accent-red" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm">{social.name}</h3>
                      <p className="text-xs section-p-typography">
                        {social.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-12">
          <p className="section-p-typography mb-6 text-left">
            {t.socials.preferEmail}{" "}
            <Link
              href="mailto:sulavbaral58@gmail.com"
              className="text-accent-red hover:underline"
            >
              sulavbaral58@gmail.com
            </Link>
          </p>
          <div className="flex justify-start">
            <Button
              asChild
              variant="outline"
              className="border-accent-red text-accent-red hover:bg-accent-red hover:text-white bg-transparent"
            >
              <Link href="/#contact">{t.socials.sendMessage}</Link>
            </Button>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
