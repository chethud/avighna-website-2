import { SiteFooter } from '@/components/site-footer';

const requests = [
  ['Withdraw consent', 'Please stop using my details for enquiry follow-up and confirm when this is complete.'],
  ['Request deletion', 'Please delete my enquiry records and explain any information you must retain.'],
  ['Access or correct data', 'Please help me review or correct the information held about my enquiry.'],
  ['Raise a grievance', 'Please review my privacy concern and reply with the outcome. My concern is …'],
] as const;

export default function Privacy() {
  return (
    <>
      <main className="bg-[#fff9ee] px-6 py-12 text-[#1e3d38]">
        <article className="mx-auto max-w-3xl space-y-5 leading-7 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:pt-5 [&_h2]:font-display [&_h2]:text-2xl">
          <a href="/">← Avighna home</a>
          <h1 className="font-display text-4xl tracking-tight sm:text-5xl">Privacy and website terms</h1>
          <p>Avighna Speciality Ingredients Pvt Ltd provides this website for business enquiries about ingredients. You can browse the catalogue without submitting your details.</p>

          <nav aria-label="Privacy topics" className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
            <a href="#requests">Withdraw consent or request deletion</a>
            <a href="#grievances">Complaints</a>
            <a href="#retention">Retention</a>
            <a href="#children">Children’s privacy</a>
            <a href="#cookies">Service providers</a>
          </nav>
          <h2>How the enquiry form works</h2>
          <p>We ask for your name, company and work email to identify your business and reply. Your product selection and description help us understand your requirements. Please provide only your own business contact details. Leave out health information, identity documents, financial details and confidential formulas.</p>
          <p>Both submission buttons send the fields above through <a href="https://web3forms.com/privacy">Web3Forms</a> for delivery to ashita@avighnacs.in. The email-only option stops here.</p>
          <p>When you choose Continue to WhatsApp, your browser includes these fields in a link sent to WhatsApp to prepare a draft. The link may remain in browser history. This website does not save the form in a database. Closing the draft does not cancel the email or undo the transfer to WhatsApp.</p>
          <p>If you tap Send, Avighna receives the message and your WhatsApp number. We use these details to respond and follow up on this enquiry. This consent does not cover promotional messages. See <a href="https://www.whatsapp.com/legal/privacy-policy" rel="noreferrer">WhatsApp’s privacy policy</a> for its handling of data. You can instead email or call us directly.</p>

          <h2 id="retention">How long information is kept</h2>
          <p>The website passes your enquiry to Web3Forms without maintaining a separate enquiry database. <a href="https://web3forms.com/privacy">Web3Forms</a> reports a default expiry of three years for submission records. The actual period depends on the form settings. Changing the setting does not automatically shorten retention for earlier submissions.</p>
          <p>Our retention policy is to keep business email and WhatsApp records only while needed to handle the enquiry and related follow-up, then delete them unless a legal obligation requires further retention. Provider logs, backups and copies on your device have separate lifetimes. Contact us to ask which records remain or to request early deletion.</p>

          <h2 id="children">Children’s privacy</h2>
          <p>This business enquiry form is for adults aged 18 or older. If you are under 18, please ask an adult to contact us using their own details. Do not include a child’s information. If a child’s details were submitted, a parent or guardian can <a href="#requests">request removal</a> using the approximate submission date. Please avoid sending the child’s information again.</p>

          <h2 id="cookies">Service providers and cookies</h2>
          <p>Vercel hosts the form and processes submissions on our behalf. Our server forwards the enquiry fields to Web3Forms for email delivery. Web3Forms may use other providers for hosting, delivery and spam checks, including checking email addresses. WhatsApp receives the draft only if you choose the chat option. You can bypass Web3Forms by contacting our office directly.</p>
          <p>This website does not use advertising or analytics cookies. Our host, Vercel, processes connection information such as IP addresses and requested pages to deliver and protect the site. Your browser also contacts Google Fonts to load typefaces. These providers may process information outside India.</p>
          <p>You can block cookies or clear site data in your browser settings. External services manage their own cookies. See the privacy information from <a href="https://vercel.com/legal/privacy-policy">Vercel</a> and <a href="https://developers.google.com/fonts/faq/privacy">Google Fonts</a>.</p>

          <h2 id="requests">Withdraw consent or manage your data</h2>
          <p>Before submitting, untick the consent box to stop submission. After submitting, select an option below or call our office. Each link opens an email draft. Review it and press Send to make your request. Use the same email address as your enquiry where possible.</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {requests.map(([label, message]) => (
              <a key={label} className="rounded-xl border border-[#b5a48f] px-4 py-3 font-semibold hover:bg-[#f4eadb]"
                href={`mailto:ashita@avighnacs.in?subject=${encodeURIComponent(label)}&body=${encodeURIComponent(message + '\n\nApproximate enquiry date (if known) — ')}`}>
                {label}
              </a>
            ))}
          </div>
          <p>Withdrawal stops future use based on your consent. It cannot recall earlier messages or undo previous processing. Ask for deletion as well if you want existing copies removed. We may need to verify your request before sharing or changing records. Never send passwords, OTPs or identity documents in your initial request.</p>

          <h2 id="grievances">How to raise a privacy complaint</h2>
          <ol className="list-decimal space-y-3 pl-5">
            <li>Use “Raise a grievance” above or contact the office below. Describe the issue, when it occurred and what you would like us to do.</li>
            <li>Our team will review the relevant records, check with service providers where necessary and reply with the outcome or explain any outstanding steps.</li>
            <li>If the issue remains unresolved, reply to the same email requesting management review or call the office with the date of your complaint. You may also pursue remedies available under applicable law.</li>
          </ol>
          <address className="rounded-2xl bg-[#1e3d38] p-6 not-italic text-[#fff9ee]">
            Avighna Speciality Ingredients Pvt Ltd<br />
            <a href="mailto:ashita@avighnacs.in?subject=Privacy%20request">ashita@avighnacs.in</a> · <a href="tel:+917019477940">+91 70194 77940</a><br />
            #1963/B, BCCHS Layout, near Vajarahalli Metro station, Kanakapura Road, Bengaluru 560109, India
          </address>

          <h2 id="terms">Website terms</h2>
          <p>The catalogue provides general product information. Confirm specifications, suitability, availability and pricing with our team before placing an order. Sending an enquiry does not place an order or create a purchase agreement.</p>
          <p>Client names and logos belong to their respective owners. Their display identifies business relationships and does not imply endorsement.</p>
          <a className="inline-block" href="/#contact">Return to enquiries</a>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
