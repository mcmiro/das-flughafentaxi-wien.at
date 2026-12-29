const WEBSITE_URL = 'https://www.das-flughafentaxi-wien.at';

const legalLinks = {
  de: {
    termsAndConditions: `${WEBSITE_URL}/agb`,
    dataProtection: `${WEBSITE_URL}/dsgvo`,
  },
  en: {
    termsAndConditions: `${WEBSITE_URL}/en/terms-and-conditions`,
    dataProtection: `${WEBSITE_URL}/en/gdpr`,
  },
};

export const getLegalLinks = (language: string) =>
  language.startsWith('en') ? legalLinks.en : legalLinks.de;
