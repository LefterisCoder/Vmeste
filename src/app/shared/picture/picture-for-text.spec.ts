import { pictureForText } from './picture-for-text';

describe('pictureForText', () => {
  it.each([
    ['Call the plumber', 'wrench'],
    ['Pay the electricity', 'high-voltage'],
    ['Πλήρωσε το ενοίκιο', 'receipt'],
    ['Καθαρισμός σπιτιού', 'broom'],
    ['Позвонить маме!', 'telephone-receiver'],
    ['Полить цветы', 'potted-plant'],
    ['Water the plants', 'potted-plant'],
    ['Buy a pillow', 'bed'],
    ['Σαββατοκύριακο στη Νάξο', 'beach-with-umbrella'],
    ['Кофемолка', 'hot-beverage'],
  ])('finds one for "%s"', (text, picture) => expect(pictureForText(text)).toBe(picture));

  it('only looks at the start of words, and at whole words where that matters', () => {
    expect(pictureForText('Concatenate')).toBeUndefined();
    expect(pictureForText('Carpet')).toBeUndefined();
    expect(pictureForText('car')).toBe('automobile');
    expect(pictureForText('')).toBeUndefined();
  });
});
