import { listMedia } from "@/lib/media-files";
import { FULL_CATALOGUE_URL, Model, catalogueUrl, isVideoFile, mediaUrl, modelMedia } from "@/lib/models";
import DownloadAllButton from "./DownloadAllButton";
import { DownloadIcon } from "./icons";

/** Site-wide downloads: every photo, every video, and the full catalogue. */
export default function DownloadLinks({ variant }: { variant: "hero" | "page" }) {
  const cls = variant === "hero" ? "hd" : "pd-dl";
  // Read from public/ at build time (these pages are statically generated).
  const photos = listMedia("photos").map(({ name, url }) => ({ name, url }));
  const videos = listMedia("videos").map(({ name, url }) => ({ name, url }));
  return (
    <>
      <DownloadAllButton files={photos} zipName="powerbook-photos.zip" label="Download all photos" className={cls} />
      <DownloadAllButton files={videos} zipName="powerbook-videos.zip" label="Download all videos" className={cls} />
      <a href={FULL_CATALOGUE_URL} download className={cls}>
        <DownloadIcon /> Download catalogue
      </a>
    </>
  );
}

/** Downloads for a single model: its photos, its videos and its catalogue pages. */
export function ModelDownloadLinks({ m }: { m: Model }) {
  const files = modelMedia(m);
  const photos = files.filter((f) => !isVideoFile(f)).map((f) => ({ name: f, url: mediaUrl(f) }));
  const videos = files.filter(isVideoFile).map((f) => ({ name: f, url: mediaUrl(f) }));
  const cat = catalogueUrl(m);
  return (
    <>
      {photos.length ? (
        <DownloadAllButton files={photos} zipName={`powerbook-${m.slug}-photos.zip`} label={`${m.name} photos`} className="pd-dl" />
      ) : null}
      {videos.length === 1 ? (
        <a href={videos[0].url} download className="pd-dl">
          <DownloadIcon /> {m.name} video
        </a>
      ) : videos.length > 1 ? (
        <DownloadAllButton files={videos} zipName={`powerbook-${m.slug}-videos.zip`} label={`${m.name} videos`} className="pd-dl" />
      ) : null}
      {cat ? (
        <a href={cat} download className="pd-dl">
          <DownloadIcon /> {m.name} catalogue (PDF)
        </a>
      ) : null}
    </>
  );
}
