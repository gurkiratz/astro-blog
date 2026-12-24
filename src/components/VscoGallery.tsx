// VSCO photos in a masonry grid, openable as a lightbox. Same lightbox setup
// as PhotoGallery so /photography behaves like the album pages.
import { useState } from 'react';
import { MasonryPhotoAlbum } from 'react-photo-album';
import Lightbox from 'yet-another-react-lightbox';
import Counter from 'yet-another-react-lightbox/plugins/counter';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import 'react-photo-album/masonry.css';
import 'yet-another-react-lightbox/styles.css';
import 'yet-another-react-lightbox/plugins/counter.css';

export interface VscoPhoto {
  src: string;
  width: number;
  height: number;
}

interface Props {
  photos: VscoPhoto[];
}

/** Closed. The lightbox reads `index >= 0` as open. */
const CLOSED = -1;

function columns(containerWidth: number) {
  if (containerWidth < 520) return 1;
  if (containerWidth < 900) return 2;
  return 3;
}

export default function VscoGallery({ photos }: Props) {
  const [open, setOpen] = useState(CLOSED);

  // Bare VSCO URLs serve the full original; their ?w= resizes are unreliable.
  const items = photos.map((p) => ({
    key: p.src,
    src: p.src,
    width: p.width,
    height: p.height,
    alt: 'Photo by Gurkirat',
  }));

  return (
    <div className="vsco-gallery">
      <MasonryPhotoAlbum
        photos={items}
        columns={columns}
        spacing={16}
        onClick={({ index }) => setOpen(index)}
      />

      <Lightbox
        open={open >= 0}
        index={open < 0 ? 0 : open}
        close={() => setOpen(CLOSED)}
        slides={items}
        plugins={[Zoom, Counter]}
        animation={{ fade: 250, swipe: 400 }}
        carousel={{ padding: '3%', finite: true }}
        counter={{ container: { style: { top: 'unset', bottom: 0 } } }}
        styles={{
          container: { backgroundColor: 'rgba(8, 8, 8, 0.94)' },
        }}
      />
    </div>
  );
}
