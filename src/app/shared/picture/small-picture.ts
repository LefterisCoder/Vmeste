/** Sharp at 48 pixels on an iPhone, and only a few kilobytes. */
const SIZE = 160;
const QUALITY = 0.8;

/**
 * A small square copy of a picture, as a data URL. White around it, so that nothing is cut off and
 * nothing see-through turns black. Null when the phone cannot read the picture.
 */
export async function smallPicture(source: string): Promise<string | null> {
  try {
    const image = new Image();
    image.src = source;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = SIZE;
    canvas.height = SIZE;
    const context = canvas.getContext('2d');
    if (!context) {
      return null;
    }
    const scale = SIZE / Math.max(image.naturalWidth, image.naturalHeight);
    const width = image.naturalWidth * scale;
    const height = image.naturalHeight * scale;
    context.fillStyle = '#fff';
    context.fillRect(0, 0, SIZE, SIZE);
    context.imageSmoothingQuality = 'high';
    context.drawImage(image, (SIZE - width) / 2, (SIZE - height) / 2, width, height);
    return canvas.toDataURL('image/jpeg', QUALITY);
  } catch {
    return null;
  }
}
