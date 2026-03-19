import { Share2 } from "lucide-react";
import {
  FacebookShareButton,
  TwitterShareButton,
  WhatsappShareButton,
  TelegramShareButton,
  EmailShareButton,
  LinkedinShareButton,
  RedditShareButton,
  FacebookIcon,
  TwitterIcon,
  WhatsappIcon,
  TelegramIcon,
  EmailIcon,
  LinkedinIcon,
  RedditIcon,
} from "react-share";

interface ShareButtonsProps {
  url?: string;
  title: string;
  description?: string;
  hashtags?: string[];
  className?: string;
  iconSize?: number;
  showLabel?: boolean;
}

export function ShareButtons({
  url,
  title,
  description = "",
  hashtags = ["2027Live", "NewYear"],
  className = "",
  iconSize = 40,
  showLabel = true,
}: ShareButtonsProps) {
  // Use current URL if not provided
  const shareUrl = url || (typeof window !== "undefined" ? window.location.href : "");
  const shareTitle = `${title} | #2027Live`;
  const shareDescription = description || title;

  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      {showLabel && (
        <div className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400">
          <Share2 className="h-4 w-4" />
          <span>Compartir</span>
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        {/* Facebook */}
        <FacebookShareButton
          url={shareUrl}
          hashtag={`#${hashtags[0]}`}
          className="transition-transform hover:scale-110 active:scale-95"
        >
          <FacebookIcon size={iconSize} round />
        </FacebookShareButton>

        {/* Twitter/X */}
        <TwitterShareButton
          url={shareUrl}
          title={shareTitle}
          hashtags={hashtags}
          className="transition-transform hover:scale-110 active:scale-95"
        >
          <TwitterIcon size={iconSize} round />
        </TwitterShareButton>

        {/* WhatsApp */}
        <WhatsappShareButton
          url={shareUrl}
          title={shareTitle}
          separator=" - "
          className="transition-transform hover:scale-110 active:scale-95"
        >
          <WhatsappIcon size={iconSize} round />
        </WhatsappShareButton>

        {/* Telegram */}
        <TelegramShareButton
          url={shareUrl}
          title={shareTitle}
          className="transition-transform hover:scale-110 active:scale-95"
        >
          <TelegramIcon size={iconSize} round />
        </TelegramShareButton>

        {/* LinkedIn */}
        <LinkedinShareButton
          url={shareUrl}
          title={shareTitle}
          summary={shareDescription}
          source="2026Live"
          className="transition-transform hover:scale-110 active:scale-95"
        >
          <LinkedinIcon size={iconSize} round />
        </LinkedinShareButton>

        {/* Reddit */}
        <RedditShareButton
          url={shareUrl}
          title={shareTitle}
          className="transition-transform hover:scale-110 active:scale-95"
        >
          <RedditIcon size={iconSize} round />
        </RedditShareButton>

        {/* Email */}
        <EmailShareButton
          url={shareUrl}
          subject={shareTitle}
          body={shareDescription}
          className="transition-transform hover:scale-110 active:scale-95"
        >
          <EmailIcon size={iconSize} round />
        </EmailShareButton>
      </div>
    </div>
  );
}
