export const contactEmail = 'sushant98677@gmail.com';

export function gmailComposeLink(subject) {
  const params = new URLSearchParams({ view: 'cm', fs: '1', to: contactEmail });
  if (subject) params.set('su', subject);
  return 'https://mail.google.com/mail/?' + params.toString();
}

export const contactEmailLink = gmailComposeLink();
