const email = 'farras.alifdaffa@gmail.com';

const subject = 'Portfolio Inquiry - Frontend Web Developer';

const body = `Hello, Farras Alif Daffa'.

I came across your portfolio and would like to discuss a potential opportunity. I would be happy to share more details and connect with you.

Best regards,
`

export const mailtoURL = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;