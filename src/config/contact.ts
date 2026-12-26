import site from './site.json';

/** Leave `contactEmail` empty in site.json until the mailbox exists; no page then shows an address. */
export const email = site.contactEmail;
/** The contact form needs a Web3Forms key. */
export const hasForm = Boolean(import.meta.env.PUBLIC_WEB3FORMS_KEY);
export const contactOpen = hasForm || Boolean(email);
