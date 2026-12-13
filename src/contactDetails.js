export const contactEmail = 'sushant98677@gmail.com';

export function gmailComposeLink(subject, body) {
  const params = new URLSearchParams({ view: 'cm', fs: '1', to: contactEmail });
  if (subject) params.set('su', subject);
  if (body) params.set('body', body);
  return 'https://mail.google.com/mail/?' + params.toString();
}

export const contactEmailLink = gmailComposeLink();
