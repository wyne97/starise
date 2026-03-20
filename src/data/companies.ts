export const hongKongWhatsApp = 'https://wa.me/85298151230';
export const hongKongWhatsAppNumber = '+852 9815 1230';
export const weChat = 'EvanLu2023';

export const companies = [
  {
    slug: 'hong-kong' as const,
    region: 'Hong Kong',
    name: 'Starise Trading Company Limited',
    domain: 'starise.hk',
    summary: 'Hong Kong-based supplier of A/B-grade used and refurbished phones for bulk buyers and resellers.',
    introduction: 'Based in Kwun Tong, we supply A/B-grade used and refurbished mobile phones to wholesale buyers and resellers worldwide.',
    inquiry: 'Contact Evan to discuss available models, grades, order quantities and shipping.',
    facts: [
      { label: 'Business', value: 'Used and refurbished mobile phone wholesale' },
      { label: 'Address', value: 'Rooms 703-708, 1 Hung To Road, Kwun Tong, Hong Kong' },
      { label: 'Contact', value: 'Evan' },
      { label: 'WeChat', value: weChat },
    ],
    contactLabel: 'WhatsApp Hong Kong',
    contactHref: hongKongWhatsApp,
    contactDetail: hongKongWhatsAppNumber,
  },
  {
    slug: 'united-states' as const,
    region: 'United States',
    name: 'STARISETEK INC',
    domain: 'starisetek.com',
    summary: 'U.S. company incorporated in Texas, with a mailing address in Richardson.',
    introduction: 'STARISETEK INC is a Texas for-profit corporation.',
    inquiry: 'The Hong Kong trading team can receive business inquiries for STARISETEK INC.',
    facts: [
      { label: 'Jurisdiction', value: 'Texas, United States' },
      { label: 'Incorporated', value: 'November 3, 2026' },
      { label: 'Texas file number', value: '6000044886' },
      { label: 'Mailing address', value: '1401 N Central Expy, Ste 100, Richardson, TX 75080-4681, USA' },
    ],
    contactLabel: 'Send a U.S. inquiry',
    contactHref: `${hongKongWhatsApp}?text=${encodeURIComponent('Hello, I have a business inquiry for STARISETEK INC.')}`,
    contactDetail: 'Via our Hong Kong WhatsApp',
  },
];
