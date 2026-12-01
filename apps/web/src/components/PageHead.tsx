import Head from "next/head";
import { env } from "next-runtime-env";

import { siteMetadata } from "~/utils/site-metadata";

const PRODUCTION_SHARE_ORIGIN = "https://shortlistos.co";

function getShareUrl() {
  const baseUrl = env("NEXT_PUBLIC_BASE_URL") ?? PRODUCTION_SHARE_ORIGIN;
  const shareUrl = new URL("/", baseUrl);

  return shareUrl.hostname === "app.shortlistos.co"
    ? new URL(PRODUCTION_SHARE_ORIGIN)
    : shareUrl;
}

export const PageHead = ({
  title,
  shareTitle = title,
  shareDescription,
}: {
  title: string;
  shareTitle?: string;
  shareDescription?: string;
}) => {
  const shareUrl = shareDescription ? getShareUrl() : undefined;
  const imageUrl = shareUrl
    ? new URL("/images/shortlistos-share.png", shareUrl).href
    : undefined;

  return (
    <Head>
      <title>{title}</title>
      {shareDescription && shareUrl && imageUrl && (
        <>
          <meta name="description" content={shareDescription} />
          <meta property="og:type" content="website" />
          <meta property="og:site_name" content={siteMetadata.title} />
          <meta property="og:url" content={shareUrl.href} />
          <meta property="og:title" content={shareTitle} />
          <meta property="og:description" content={shareDescription} />
          <meta property="og:image" content={imageUrl} />
          <meta property="og:image:width" content="1359" />
          <meta property="og:image:height" content="856" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={shareTitle} />
          <meta name="twitter:description" content={shareDescription} />
          <meta name="twitter:image" content={imageUrl} />
        </>
      )}
      <meta
        name="viewport"
        content="width=device-width, initial-scale=1, maximum-scale=1"
      />
      <link rel="icon" href="/images/favicon/logo-v3.2_640x640px_radius.png" />
      <link rel="manifest" href="/manifest.json" />
    </Head>
  );
};
