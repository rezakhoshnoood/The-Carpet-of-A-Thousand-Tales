/* ------------------------------------------------------------------
 *  SITE CONFIG — edit this file to customise the website
 * ------------------------------------------------------------------ */
import prince from './assets/images/panel-prince.webp'
import lamp from './assets/images/panel-lamp.webp'
import tree from './assets/images/panel-tree.webp'
import horse from './assets/images/panel-horse.webp'
import shirley from './assets/images/panel-shirley.webp'
import poster from './assets/images/phone-poster.webp'
import medallion from './assets/images/carpet-medallion.webp'
import face from './assets/images/carpet-face.webp'
import carpet from './assets/images/original-carpet.webp'
import floral from './assets/images/carpet-floral.webp'

/** Genuine frames and close-ups of the featured Haghighi carpet, extracted from the original reel. */
export const IMG = { prince, lamp, tree, horse, shirley, poster, medallion, face, carpet, floral }
export type ImgKey = keyof typeof IMG

export const SITE = {
  /**
   * Your vertical (9:16) MP4 file.
   * 1) Put the file at:  public/video/teaser.mp4
   * 2) Or paste any direct MP4 link, e.g. "https://example.com/teaser.mp4"
   * If the file can't be loaded, the site automatically plays the reel from Instagram.
   */
  videoSrc: new URL("video/teaser.mp4", document.baseURI).toString(),
  videoPoster: poster,

  instagram: {
    handle: 'Amirhossein_haghighi',
    profileUrl: 'https://www.instagram.com/amirhossein_haghighi/',
    reelUrl: 'https://www.instagram.com/reel/DZS5T6Fst9l/',
    shareUrl: 'https://www.instagram.com/share/BCSFDZSsTe',
    embedUrl: 'https://www.instagram.com/reel/DZS5T6Fst9l/embed/',
  },

  /** After publishing on Behance, paste the project URL here to show a “View on Behance” button. */
  behanceUrl: '',

  /** Shows the “Behance Kit” link in the footer (export Behance-ready images). */
  showBehanceKitLink: true,
}
