import * as React from "react";
import { withPrefix } from "gatsby";
import Modal from "./Modal";
import { useText } from "../i18n";

const files = [
  {
    file: "afkathon-team-blurred.webp",
    width: 1440,
    height: 1080,
  },
  {
    file: "afkathon-stage.webp",
    width: 940,
    height: 1253,
  },
];

export default function PhotoGallery() {
  const t = useText().awards;
  const photos = files.map((file, i) => ({ ...file, ...t.photos[i] }));
  const [selected, setSelected] = React.useState(null);
  return (
    <div className="award-gallery">
      {photos.map((photo) => (
        <figure key={photo.file}>
          <button
            type="button"
            className="photo-zoom"
            aria-label={photo.caption + " – " + t.zoom}
            onClick={() => setSelected(photo)}
          >
            <img
              src={withPrefix("/images/" + photo.file)}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              decoding="async"
              loading="lazy"
            />
          </button>
          <figcaption>
            {photo.caption} <span>{t.zoom}</span>
          </figcaption>
        </figure>
      ))}
      {selected && (
        <Modal
          id="photo-viewer"
          titleId="photo-title"
          onDismiss={() => setSelected(null)}
        >
          <div className="photo-toolbar">
            <h2 id="photo-title">{selected.caption}</h2>
            <button type="button" onClick={() => setSelected(null)}>
              {t.close}
            </button>
          </div>
          <img
            src={withPrefix("/images/" + selected.file)}
            alt={selected.alt}
          />
        </Modal>
      )}
    </div>
  );
}
