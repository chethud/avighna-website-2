import { SiteFooter } from '@/components/site-footer';

export default function Privacy() {
  return (
    <>
      <main className="bg-[#fff9ee] px-6 py-12 text-[#1e3d38]">
        <article className="mx-auto max-w-3xl space-y-5 leading-7 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:pt-5 [&_h2]:font-display [&_h2]:text-2xl">
          <a href="/">← Avighna home</a>
          <h1 className="font-display text-4xl tracking-tight sm:text-5xl">Privacy and website terms</h1>
          <p>Avighna Speciality Ingredients Pvt Ltd provides this website for business enquiries about ingredients. You can browse the catalogue without submitting your details.</p>

          <h2>How the enquiry form works</h2>
          <p>We ask for your name, company and work email to identify your business and reply. Your product selection and description help us understand your requirements. Please provide only your own business contact details. Leave out health information, identity documents, financial details and confidential formulas.</p>
          <p>Both submission buttons send the fields above through <a href="https://web3forms.com/privacy">Web3Forms</a> for delivery to ashita@avighnacs.in. The email-only option stops here.</p>
          <p>When you choose Continue to WhatsApp, your browser includes these fields in a link sent to WhatsApp to prepare a draft. The link may remain in browser history. This website does not save the form in a database. Closing the draft does not cancel the email or undo the transfer to WhatsApp.</p>
          <p>If you tap Send, Avighna receives the message and your WhatsApp number. We use these details to respond and follow up on this enquiry. This consent does not cover promotional messages. See <a href="https://www.whatsapp.com/legal/privacy-policy" rel="noreferrer">WhatsApp’s privacy policy</a> for its handling of data. You can instead email or call us directly.</p>

          <h2 id="cookies">Cookies and website services</h2>
          <p>This website does not use advertising or analytics cookies. Our host, Vercel, processes connection information such as IP addresses and requested pages to deliver and protect the site. Your browser also contacts Google Fonts to load typefaces. These providers may process information outside India.</p>
          <p>You can block cookies or clear site data in your browser settings. External services manage their own cookies. See the privacy information from <a href="https://vercel.com/legal/privacy-policy">Vercel</a> and <a href="https://developers.google.com/fonts/faq/privacy">Google Fonts</a>.</p>

          <h2 id="requests">Withdrawal, data requests and complaints</h2>
          <p>Messages you send can remain in business chat or email records after you leave this site. You can withdraw consent, ask what information we hold, request a correction or deletion, or raise a grievance. Withdrawal applies to future use. Some records may need to be retained by law.</p>
          <p>Contact Avighna with the approximate enquiry date and the contact details you used so we can locate the message. Please do not send passwords or OTPs.</p>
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
