import { describe, expect, it } from 'vitest';

import getTextWithHighlight from '../getTextWithHighlight';

const mark = (text: string, key: number) => <mark key={key}>{text}</mark>;

const cases: [string, Array<string | React.JSX.Element>][] = [
  ['Lorem ipsum dolor sit amet', ['Lorem ipsum dolor sit amet']],
  [
    'Lorem ipsum **dolor** sit amet',
    ['Lorem ipsum ', mark('dolor', 1), ' sit amet'],
  ],
  [
    'Lorem ipsum dolor sit **amet**',
    ['Lorem ipsum dolor sit ', mark('amet', 1)],
  ],
  [
    '**Lorem** ipsum dolor sit amet',
    [mark('Lorem', 1), ' ipsum dolor sit amet'],
  ],
  [
    '**Lorem ipsum dolor sit amet**',
    [mark('Lorem ipsum dolor sit amet', 1)],
  ],
  [
    'Lorem **ipsum** dolor **sit** amet',
    [
      'Lorem ',
      mark('ipsum', 1),
      ' dolor ',
      mark('sit', 3),
      ' amet',
    ],
  ],
  [
    "L**or,em Ip.sum D?olor S'it Am!e**t",
    ['L', mark("or,em Ip.sum D?olor S'it Am!e", 1), 't'],
  ],
  [
    '**Lor****em** ipsum dolor sit **amet**',
    [
      mark('Lor', 1),
      mark('em', 3),
      ' ipsum dolor sit ',
      mark('amet', 5),
    ],
  ],
];

describe('getTextWithHighlight', () => {
  it.each(cases)(
    'should return string with added <mark> elements for %s',
    (text, expectedResult) => {
      // when
      const result = getTextWithHighlight(text);

      // then
      expect(result).toEqual(expectedResult);
    },
  );
});
