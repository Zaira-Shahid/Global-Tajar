"use client";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";

export default function ProductLightbox({
  slides,
  index,
  onClose,
}: {
  slides: { src: string; alt: string }[];
  index: number;
  onClose: () => void;
}) {
  return <Lightbox open index={index} close={onClose} slides={slides} plugins={[Zoom]} />;
}
