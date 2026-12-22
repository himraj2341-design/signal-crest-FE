import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSectionDef } from "@/components/legal/LegalPage";
import { Confirm, H3, LI, P, Placeholder, Strong, UL } from "@/components/legal/LegalText";
import { LEGAL_ROUTES, PLACEHOLDER as PH } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms that apply when you use the Signal Crest Media website and submit information through it.",
};

/*
 * DRAFT — NOT ATTORNEY-APPROVED.
 * Every section needs review by a qualified US attorney. Sections 7, 8, 15, 16 and 17 in particular
 * are marked "ATTORNEY REVIEW". Remove each <Confirm> callout once the underlying fact is verified.
 */

const privacy = (
  <Link href={LEGAL_ROUTES.privacy} className="font-semibold text-plum-800 underline decoration-marigold decoration-2 underline-offset-4">
    Privacy Policy
  </Link>
);

const sections: LegalSectionDef[] = [
  {
    id: "acceptance",
    title: "Acceptance of these Terms",
    content: (
      <>
        <P>
          These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern your use of this website, which is operated by{" "}
          <Placeholder>{PH.entityName}</Placeholder> (&ldquo;Signal Crest Media,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;
          or &ldquo;our&rdquo;). By using the website or submitting a form, you agree to these Terms and acknowledge our{" "}
          {privacy}. If you do not agree, please do not use the website.
        </P>
      </>
    ),
  },
  {
    id: "eligibility",
    title: "Eligibility and intended audience",
    content: (
      <P>
        The website is intended for adults in the United States. You must be at least 18 years old, and of legal age to
        enter into a binding agreement in your state, to submit a loan application or other consumer request. Businesses
        may use the business inquiry form to contact us about partnerships.
      </P>
    ),
  },
  {
    id: "our-services",
    title: "What this website does",
    content: (
      <>
        <P>
          Signal Crest Media is a performance marketing and lead generation company. Through this website, consumers can
          submit a personal loan application or similar request, which we transmit as a lead to Freshway Media for
          further processing.
        </P>
        <P>
          <Strong>Signal Crest Media is not a lender</Strong> and does not make credit decisions, issue loans, provide
          insurance or broker any financial product. Nothing on the website is a loan offer, a commitment to lend, or
          financial, legal or tax advice.
        </P>
        {/* ATTORNEY REVIEW: confirm the "not a lender" statement and whether any state licensing or
            lead-generation disclosures are required for the states served. */}
      </>
    ),
  },
  {
    id: "your-information",
    title: "Information you submit and its accuracy",
    content: (
      <>
        <P>
          You agree that the information you submit is true, accurate, current and complete, that it is your own
          information, and that you are authorized to provide it. Do not submit information about another person.
          Inaccurate information may delay or prevent your request from being processed.
        </P>
        <P>How we collect, use and share information is described in our {privacy}.</P>
      </>
    ),
  },
  {
    id: "transmission-to-freshway",
    title: "Submission and transmission to Freshway Media",
    content: (
      <>
        <P>
          When you complete and submit the loan application, the information you provide is transmitted to Freshway
          Media through its lead-submission system so that it can process your request. Before you submit, you will be
          asked to acknowledge this transmission. The application will not be submitted unless you do.
        </P>
        <P>
          Submitting the form means you are asking for your request to be processed. It does not guarantee that your
          request will be accepted, reviewed by any particular company, or result in an offer.
        </P>
      </>
    ),
  },
  {
    id: "freshway-processing",
    title: "Freshway Media's separate processing and policies",
    content: (
      <>
        <P>
          Freshway Media is a separate company. Once it receives your information, its handling of that information is
          governed by its own privacy policy, terms and any applicable agreements, not by these Terms. We do not control
          Freshway Media&apos;s practices and are not responsible for them. You can review Freshway Media&apos;s privacy
          policy at <Placeholder>{PH.freshwayPrivacyUrl}</Placeholder> and its terms at{" "}
          <Placeholder>{PH.freshwayTermsUrl}</Placeholder>.
        </P>
        <Confirm>
          Confirm whether Freshway Media may forward submitted information to lenders or other companies. If it may,
          that must be disclosed clearly, and any company that may contact the consumer must be identified where the law
          requires it.
        </Confirm>
      </>
    ),
  },
  {
    id: "consent-to-contact",
    title: "Consent to be contacted",
    content: (
      <>
        {/* ATTORNEY REVIEW: this section deliberately creates no consent. Any consent to marketing calls or texts
            must be obtained through a separate, clearly worded disclosure that meets the TCPA, FCC rules and any
            applicable state telemarketing laws. */}
        <P>
          <Strong>Submitting an application or inquiry is different from agreeing to receive marketing calls or text
          messages.</Strong> Providing your phone number on a form does not, by itself, give anyone permission to call
          or text you using an automatic telephone dialing system, an artificial or prerecorded voice, or automated text
          messages for marketing purposes.
        </P>
        <P>
          Where we, or a company we work with, would like to contact you with marketing calls or text messages using
          those technologies, we will ask for your permission separately, with a clear disclosure that identifies who may
          contact you and how. You are never required to give that permission as a condition of buying any goods or
          services, and you can decline it and still submit your request.
        </P>
        <P>
          You may still receive non-marketing communications that relate directly to a request you submitted, where the
          law permits.
        </P>
        <Confirm>
          The loan application currently contains a consent checkbox whose wording is a placeholder. Its final text,
          the companies it names, and whether it covers calls, texts or both must be approved by counsel before launch.
          This section must then be updated to match it.
        </Confirm>
      </>
    ),
  },
  {
    id: "electronic-communications",
    title: "Electronic communications, calls and text messages",
    content: (
      <>
        <H3>Communications you agree to</H3>
        <P>
          If you give consent to receive calls or text messages, it applies only to the parties, phone number and
          purposes described in the disclosure you agreed to. Message and data rates may apply to text messages.
        </P>
        <H3>Withdrawing consent</H3>
        <P>
          You can withdraw consent at any time by any reasonable means. For example, you can reply &ldquo;STOP&rdquo; to a
          text message, tell the caller during a call, or contact us at <Placeholder>{PH.contactEmail}</Placeholder>.
          Withdrawing consent does not affect communications you have separately agreed to with another company; you
          may need to contact that company directly.
        </P>
        <H3>Email</H3>
        <P>
          Marketing emails will identify the sender and include a way to unsubscribe. Unsubscribing does not stop
          transactional messages about a request you made.
        </P>
        <H3>Electronic records</H3>
        <P>
          You agree that we may provide disclosures and keep records of your acknowledgments electronically, and that
          checking a box or clicking a button on the website can be your electronic signature where the law allows.
        </P>
        {/* ATTORNEY REVIEW: confirm E-SIGN Act requirements are met for any consent that relies on electronic signature. */}
      </>
    ),
  },
  {
    id: "no-guarantee",
    title: "No guarantee of approval, funding or availability",
    content: (
      <>
        <P>We do not guarantee that:</P>
        <UL>
          <LI>your request will be accepted, reviewed or matched with any lender or other company;</LI>
          <LI>you will be approved for a loan, receive funding, or obtain insurance coverage;</LI>
          <LI>any particular loan amount, rate, term or fee will be offered; or</LI>
          <LI>any product or service will be available in your state.</LI>
        </UL>
        <P>
          Any decision about credit, insurance or other services is made by the company offering it, under its own
          criteria, and may involve a credit check. Review the terms of any offer carefully before accepting it.
        </P>
      </>
    ),
  },
  {
    id: "third-party-sites",
    title: "Third-party websites and services",
    content: (
      <P>
        The website may link to, or send information to, websites and services we do not operate, including Freshway
        Media. We are not responsible for their content, products, policies or practices. Your dealings with them are
        between you and them.
      </P>
    ),
  },
  {
    id: "availability",
    title: "Website availability and technical interruptions",
    content: (
      <P>
        We aim to keep the website available, but it may be interrupted, delayed or unavailable for maintenance,
        technical problems or reasons outside our control. A form submission may fail to transmit because of a technical
        error. We may change, suspend or discontinue any part of the website at any time without notice.
      </P>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property and permitted use",
    content: (
      <P>
        The website and its content, including text, design, logos and graphics, are owned by or licensed to Signal Crest
        Media and are protected by intellectual property laws. You may view and use the website for your personal,
        non-commercial purposes. You may not copy, reproduce, modify, distribute or create derivative works from it
        without our written permission, except as the law allows.
      </P>
    ),
  },
  {
    id: "prohibited-uses",
    title: "Prohibited activities",
    content: (
      <>
        <P>When using the website, you agree not to:</P>
        <UL>
          <LI>submit false, misleading or fraudulent information, or information about another person without authorization;</LI>
          <LI>impersonate any person or company;</LI>
          <LI>submit forms using bots, scripts or other automated means;</LI>
          <LI>attempt to gain unauthorized access to the website, its servers or connected systems;</LI>
          <LI>interfere with, disrupt or overload the website, or introduce viruses or harmful code;</LI>
          <LI>scrape, harvest or collect data from the website; or</LI>
          <LI>use the website for any unlawful purpose.</LI>
        </UL>
      </>
    ),
  },
  {
    id: "disclaimer",
    title: "Disclaimer of warranties",
    content: (
      <P>
        To the fullest extent permitted by law, the website and its content are provided &ldquo;as is&rdquo; and
        &ldquo;as available,&rdquo; without warranties of any kind, whether express or implied, including implied
        warranties of merchantability, fitness for a particular purpose and non-infringement. We do not warrant that the
        website will be uninterrupted, error-free or secure. Some states do not allow the exclusion of certain
        warranties, so some of these exclusions may not apply to you.
      </P>
    ),
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of liability",
    content: (
      <>
        {/* ATTORNEY REVIEW: scope and any monetary cap. */}
        <P>
          To the fullest extent permitted by applicable law, Signal Crest Media and its owners, employees and agents will
          not be liable for any indirect, incidental, special, consequential or punitive damages, or for any loss of
          profits, data or opportunity, arising from your use of the website, any decision made by a lender or other
          third party, or the acts or omissions of any third party, including Freshway Media.
        </P>
        <P>
          Nothing in these Terms limits liability that cannot be limited under applicable law, including any rights you
          have under consumer protection laws.
        </P>
      </>
    ),
  },
  {
    id: "indemnification",
    title: "Indemnification",
    content: (
      <P>
        To the extent permitted by applicable law, you agree to indemnify and hold harmless Signal Crest Media and its
        owners, employees and agents from claims, losses and expenses, including reasonable attorneys&apos; fees, arising
        from your violation of these Terms, your misuse of the website, or information you submit that you were not
        authorized to provide.
        {/* ATTORNEY REVIEW: enforceability against consumers varies by state. */}
      </P>
    ),
  },
  {
    id: "governing-law",
    title: "Governing law and disputes",
    content: (
      <>
        {/* ATTORNEY REVIEW: decide whether to add an arbitration agreement or class-action waiver. None is
            included in this draft, and one should not be added without counsel. */}
        <P>
          These Terms are governed by the laws of the State of <Placeholder>{PH.governingState}</Placeholder> and
          applicable federal law, without regard to conflict-of-law rules. Subject to applicable law, any dispute arising
          from these Terms or the website will be brought in the state or federal courts located in{" "}
          <Placeholder>{PH.governingState}</Placeholder>.
        </P>
        <P>
          Before filing a claim, we encourage you to contact us at <Placeholder>{PH.contactEmail}</Placeholder> so we can
          try to resolve the issue informally. Nothing in this section limits rights that you have under the consumer
          protection laws of your state of residence.
        </P>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to these Terms",
    content: (
      <P>
        We may update these Terms from time to time. The &ldquo;Last updated&rdquo; date at the top shows when they were
        last revised. Changes apply from that date to use of the website after the update; they do not change the terms
        that applied to a submission you made earlier.
      </P>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    content: (
      <>
        <P>Questions about these Terms can be sent to:</P>
        <address className="mt-4 rounded-[12px] border border-line bg-surface p-5 leading-[1.8] not-italic text-ink-2">
          <Strong>
            <Placeholder>{PH.entityName}</Placeholder>
          </Strong>
          <br />
          Email: <Placeholder>{PH.contactEmail}</Placeholder>
          <br />
          Mail: <Placeholder>{PH.mailingAddress}</Placeholder>
        </address>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      current="terms"
      eyebrow="Legal"
      title="Terms & Conditions"
      intro={
        <p>
          The terms that apply when you use the Signal Crest Media website, including what happens when you submit a loan
          application and how consent to be contacted works.
        </p>
      }
      sections={sections}
    />
  );
}
