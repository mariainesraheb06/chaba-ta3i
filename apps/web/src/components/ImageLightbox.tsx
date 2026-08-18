// apps/web/src/components/ImageLightbox.tsx
import { motion, AnimatePresence } from "framer-motion";

interface ImageLightboxProps {
  imageUrl: string | null;
  onClose: () => void;
}

function ImageLightbox({ imageUrl, onClose }: ImageLightboxProps) {
  return (
    <AnimatePresence>
      {imageUrl && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6 cursor-pointer"
        >
          <motion.img
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            src={imageUrl}
            className="max-w-full max-h-full rounded-lg"
            onClick={(e) => e.stopPropagation()} // clicking the image itself shouldn't close it
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ImageLightbox;