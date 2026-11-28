import React, { useState } from 'react';
import { WEBP_IMAGES } from '../data/webpImages';

type OptimizedImageProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  /** Chemin de l'image JPEG de repli, ex. `/images/photo.jpg`. */
  src: string;
  alt: string;
  /** Variantes WebP responsive (descripteurs `w`). */
  webpSrcSet?: string;
};

/**
 * Affiche l'image en WebP quand la variante existe réellement, avec repli JPEG.
 * `display: contents` évite d'ajouter une boîte dans le layout : toutes les
 * classes passées à `className` continuent de s'appliquer à la balise `<img>`.
 */
export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  webpSrcSet,
  onError,
  ...rest
}) => {
  const [webpFailed, setWebpFailed] = useState(false);

  const isLocal = src.startsWith('/images/');
  const webpSrc = isLocal ? src.replace(/\.(jpe?g|png)$/i, '.webp') : src;
  const canUseWebp =
    !webpFailed && (webpSrcSet ? true : webpSrc !== src && WEBP_IMAGES.has(webpSrc));
  const sources = canUseWebp ? webpSrcSet ?? webpSrc : undefined;

  return (
    <picture style={{ display: 'contents' }}>
      {sources && <source srcSet={sources} sizes={rest.sizes} type="image/webp" />}
      <img
        src={src}
        alt={alt}
        {...rest}
        onError={(event) => {
          // Un WebP manquant ne doit jamais laisser un hero sans image.
          if (canUseWebp && sources) setWebpFailed(true);
          onError?.(event);
        }}
      />
    </picture>
  );
};
