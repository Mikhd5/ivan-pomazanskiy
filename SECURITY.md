# Security Policy — Ivan Pomazanskiy

## Supported deployment

The public website is a static HTML/CSS/JavaScript site hosted on Vercel. The website itself does not provide an API or persist booking form submissions in a site database. The booking form prepares a WhatsApp message in the visitor's browser; the visitor reviews and sends it.

## Reporting a vulnerability

Please do not publish exploitable details in a public issue. Report suspected security vulnerabilities privately to **posulka-london@mail.ua** with:

- the affected page or URL;
- a concise description and potential impact;
- reproduction steps or a proof of concept that does not access other people's data;
- your contact details, if you would like a response.

Do not include real customer data, passwords, access tokens, or other secrets in a report.

## Scope and limitations

The website's HTML, CSS, JavaScript, and public images are delivered to visitors' browsers and are therefore inspectable. Do not place API keys, passwords, private tokens, or other secrets in client-side files. Any future server-side integrations must keep credentials in server-side environment variables and validate input on the server.
