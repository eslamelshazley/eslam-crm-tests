/* The approved field sets, in one place.
   Add a field to a result by editing its line here — nothing else needs to change.
   `shown` and `hidden` are field keys, and a key is the id prefix in the lead panel
   (field "f-type-3" is key "f-type"). Add a new key to FIELD_KEYS and it is picked up
   by every field-set assertion. */

export const FIELD_KEYS = [
  'bpr',      // budget + payment row
  'typelbl',  // label: interested in what
  'f-type',   // the input for it
  'arealbl',  // label: area / compound
  'f-area',   // the input for it
  'cilbox',   // CIL question
  'cbwrap',   // next-call time (follow-up only)
  'mtgwrap',  // meeting time (meeting only)
  'rlwrap',   // add-a-unit button (resale only)
  'notewrap', // the one note box
  'fnwrap',   // the old separate future-note box, retired: always hidden
] as const;

export type FieldKey = (typeof FIELD_KEYS)[number];

export type ResultExpectation = {
  code: string;
  label: string;
  shown: FieldKey[];
  hidden: FieldKey[];
};

const RICH: FieldKey[] = ['bpr', 'typelbl', 'f-type', 'arealbl', 'f-area', 'cilbox'];

export const RESULT_FIELDS: Record<string, ResultExpectation> = {
  new: {
    code: 'new',
    label: 'جديد',
    shown: ['notewrap'],
    hidden: [...RICH, 'cbwrap', 'mtgwrap', 'rlwrap', 'fnwrap'],
  },
  not_interested: {
    code: 'not_interested',
    label: 'مش مهتم',
    shown: ['notewrap'],
    hidden: [...RICH, 'cbwrap', 'mtgwrap', 'rlwrap', 'fnwrap'],
  },
  interested: {
    code: 'interested',
    label: 'فولو',
    shown: [...RICH, 'cbwrap', 'notewrap'],
    hidden: ['mtgwrap', 'rlwrap', 'fnwrap'],
  },
  meeting_set: {
    code: 'meeting_set',
    label: 'ميتنج',
    shown: [...RICH, 'mtgwrap', 'notewrap'],
    hidden: ['cbwrap', 'rlwrap', 'fnwrap'],
  },
  future_potential: {
    code: 'future_potential',
    label: 'اهتمام مستقبلي',
    shown: ['notewrap'],
    hidden: [...RICH, 'cbwrap', 'mtgwrap', 'rlwrap', 'fnwrap'],
  },
  has_resale: {
    code: 'has_resale',
    label: 'ريسيل',
    shown: ['rlwrap', 'notewrap'],
    hidden: [...RICH, 'cbwrap', 'mtgwrap', 'fnwrap'],
  },
  wrong_number: {
    code: 'wrong_number',
    label: 'رقم غلط',
    shown: ['notewrap'],
    hidden: [...RICH, 'cbwrap', 'mtgwrap', 'rlwrap', 'fnwrap'],
  },
};

/* The five states the drawings were approved for. */
export const APPROVED_RESULTS = ['new', 'not_interested', 'interested', 'meeting_set', 'future_potential'];
