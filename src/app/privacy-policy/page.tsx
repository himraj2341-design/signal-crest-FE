import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSectionDef } from "@/components/legal/LegalPage";
import { Confirm, H3, LI, P, Placeholder, Strong, UL } from "@/components/legal/LegalText";
import { LEGAL_ROUTES, PLACEHOLDER as PH } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Signal Crest Media collects, uses and shares information submitted through its website.",
};

/*
 * DRAFT — NOT ATTORNEY-APPROVED.
 * Provisions marked "ATTORNEY REVIEW" below need sign-off from a qualified US privacy/advertising
 * attorney. Items rendered with <Confirm> describe facts the business must verify against its
 * actual backend, hosting and contracts before publication; remove each callout once resolved.
 */

const terms = (
  <Link href={LEGAL_ROUTES.terms} className="font-semibold text-plum-800 underline decoration-marigold decoration-2 underline-offset-4">
    Terms &amp; Conditions
  </Link>
);

const sections: LegalSectionDef[] = [
  {
    id: "who-we-are",
    title: "Who we are and what this policy covers",
    content: (
      <>
        <P>
          This Privacy Policy explains how <Placeholder>{PH.entityName}</Placeholder> (&ldquo;Signal Crest Media,&rdquo;
          &ldquo;we,&rdquo; &ldquo;us&rdquo; or &ldquo;our&rdquo;) collects, uses and shares information through this
          website, including the personal loan application and our business inquiry form.
        </P>
        <P>
          Signal Crest Media is a performance marketing and consumer lead generation company. When you submit a loan
          application or similar request on this website, we act as the <Strong>point of collection</Strong>: we collect
          the information you choose to provide and transmit it to Freshway Media, the intended recipient of submitted
          leads, so that it can process your request.
        </P>
        <P>
          This policy applies to information collected through this website. It does not cover how Freshway Media or any
          other third party handles information after receiving it. That handling is governed by their own policies,
          terms and agreements, as described in Section 4.
        </P>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    content: (
      <>
        <P>
          The information we request depends on the form you use and the product or service you are asking about. Not
          every form collects every category below. Where a field is optional, it is labeled as optional.
        </P>
        <H3>Information you provide</H3>
        <UL>
          <LI title="Identity and contact details:">first, middle and last name, email address, mobile and home phone numbers, and your preferred time to be called.</LI>
          <LI title="Residential information:">street address, city, state, ZIP code, whether you own or rent, and how long you have lived there.</LI>
          <LI title="Date of birth.">Used to confirm that you are old enough to apply.</LI>
          <LI title="Social Security number,">where required for the type of application you submit.</LI>
          <LI title="Driver's license or state ID information,">including the issuing state, where required.</LI>
          <LI title="Military status,">for example whether you are an active-duty service member or dependent.</LI>
          <LI title="Employment and income information:">employer name and contact details, job title, time with your employer, income source, monthly take-home income, pay frequency and upcoming pay dates.</LI>
          <LI title="Loan-related information:">requested loan amount and purpose, estimated credit rating, approximate unsecured debt, vehicle ownership and whether you have a co-signer.</LI>
          <LI title="Banking and financial account information,">where required: bank name, routing number, account number, account type, direct-deposit status and time with your bank.</LI>
          <LI title="Consent records and communication preferences:">whether you checked a consent or acknowledgment box, the text of the disclosure you were shown, the time you agreed, and any optional offers you chose.</LI>
          <LI title="Business inquiry details:">if you use our business inquiry form, your name, work email, company and message.</LI>
        </UL>
        <H3>Information collected automatically</H3>
        <UL>
          <LI title="Technical information:">IP address, browser type and version (user agent), device and operating system information, and the address of the page where you submitted a form.</LI>
          <LI title="Website interaction data:">limited information about how your browser requested pages from our website, such as dates, times and pages visited, which our hosting systems may record when delivering the website.</LI>
        </UL>
        <Confirm>
          Confirm which technical data the production backend and hosting provider actually record (for example request
          logs), and whether a form-certification tool such as TrustedForm will be added. If one is added, it records
          details of your interaction with the form, and this section and Section 8 must be updated to describe it.
        </Confirm>
        <P>
          Some of this information, including your Social Security number, driver&apos;s license number and financial
          account numbers, is considered <Strong>sensitive personal information</Strong> under certain state privacy
          laws. We ask for it only where it is needed for the application you choose to submit.
        </P>
      </>
    ),
  },
  {
    id: "how-we-use-information",
    title: "How we use information",
    content: (
      <>
        <P>We use the information described above for the following purposes:</P>
        <UL>
          <LI>To submit your consumer inquiry or loan-related request as a lead.</LI>
          <LI>To transmit your submitted information to Freshway Media so that it can receive and process your request.</LI>
          <LI>To respond to your questions and requests, including business inquiries.</LI>
          <LI>To facilitate communications related to the application or service you requested.</LI>
          <LI>To maintain records of consents, acknowledgments and submissions where applicable.</LI>
          <LI>To validate submissions, and to protect our website and users through security, fraud prevention and abuse detection.</LI>
          <LI>To operate, maintain and troubleshoot the website.</LI>
          <LI>To comply with legal obligations and respond to lawful requests.</LI>
        </UL>
        <P>
          Submitting an application or inquiry is not, by itself, consent to receive marketing calls or text messages.
          See our {terms} for how consent to be contacted works.
        </P>
      </>
    ),
  },
  {
    id: "how-information-is-shared",
    title: "How information is shared",
    content: (
      <>
        <H3>Freshway Media</H3>
        <P>
          Information you submit through the loan application is transmitted to Freshway Media through its
          lead-submission system for further processing. Freshway Media&apos;s subsequent collection, use, sharing and
          retention of that information is governed by Freshway Media&apos;s own privacy policy, terms and any applicable
          agreements, not by this policy. You can review Freshway Media&apos;s privacy policy at{" "}
          <Placeholder>{PH.freshwayPrivacyUrl}</Placeholder> and its terms at{" "}
          <Placeholder>{PH.freshwayTermsUrl}</Placeholder>.
        </P>
        {/* ATTORNEY REVIEW: the legal role of Freshway Media (e.g. third party, service provider/processor, or
            controller) has not been verified and is deliberately not stated. */}
        <Confirm>
          Confirm the contractual relationship with Freshway Media, whether Freshway Media may share submitted
          information with lenders or other parties, and whether Signal Crest Media receives payment for submitted
          leads. These facts determine how this section must be worded, and whether the transfer is a
          &ldquo;sale&rdquo; or &ldquo;sharing&rdquo; of personal information under California and other state laws
          (see Section 9).
        </Confirm>
        <H3>Service providers</H3>
        <P>
          Other service providers may process limited information where necessary to operate this website, for example
          website hosting and content delivery, security and infrastructure services. These providers receive only the
          information needed to perform those services.
        </P>
        <Confirm>
          List or describe the actual service providers used in production (hosting, server functions, email delivery,
          error monitoring, form certification, analytics) and what information each receives.
        </Confirm>
        <H3>Legal and safety reasons</H3>
        <P>
          We may disclose information when required by law, regulation, subpoena, court order or other valid legal
          process, or when we believe in good faith that disclosure is necessary to protect the rights, property or
          safety of Signal Crest Media, our users or others, or to investigate fraud or security issues.
        </P>
        <H3>Business transfers</H3>
        <P>
          If Signal Crest Media is involved in a merger, acquisition, financing, reorganization or sale of assets,
          information we hold may be transferred as part of that transaction, subject to applicable law.
        </P>
      </>
    ),
  },
  {
    id: "storage-and-retention",
    title: "Data storage and retention",
    content: (
      <>
        {/* Intended business statement, supplied by the client. NOT YET VERIFIED against a production backend:
            as of this draft, the website has no server-side submission code (see the project README). */}
        <P>
          Signal Crest Media does not intend to maintain a separate database of consumer application information.
          Information submitted through the relevant forms is transmitted to Freshway Media for further processing.
        </P>
        <P>
          To transmit your application, the information you submit passes through the systems that run this website.
          It may be handled temporarily by those systems, and by our hosting provider, while it is being transmitted.
        </P>
        <Confirm>
          Before publishing, verify and describe: (1) whether submissions pass through a Signal Crest Media server or
          serverless function and for how long they are held there; (2) whether hosting, server, error-monitoring or
          analytics logs record any submitted fields, and how long those logs are kept; (3) whether Freshway Media&apos;s
          API request or response data is stored anywhere; (4) where consent and acknowledgment records are kept, and
          for how long; and (5) how long business inquiry messages are kept. California law requires disclosing how
          long each category of personal information is retained, or the criteria used to decide.
        </Confirm>
        <P>
          Information received by Freshway Media is retained according to Freshway Media&apos;s own policies and
          agreements. We do not control and cannot describe Freshway Media&apos;s retention periods.
        </P>
      </>
    ),
  },
  {
    id: "data-security",
    title: "Data security",
    content: (
      <>
        <P>
          We use reasonable administrative, technical and physical measures designed to protect information submitted
          through this website. For example:
        </P>
        <UL>
          <LI>The loan application masks Social Security and bank account numbers as you type them.</LI>
          <LI>Application details are not placed in the page address (URL) and are not saved in your browser&apos;s storage.</LI>
          <LI>Sensitive fields are not used for your browser&apos;s autofill suggestions.</LI>
        </UL>
        <Confirm>
          Describe production safeguards only once they are in place and verified, such as HTTPS on the production
          domain, how API credentials are stored on the server, and access controls on any logs.
        </Confirm>
        <P>
          No method of transmitting or storing information over the internet is completely secure, and we cannot
          guarantee the security of information you send to us. Please contact us right away if you believe your
          information has been compromised.
        </P>
      </>
    ),
  },
  {
    id: "cookies-and-tracking",
    title: "Cookies and tracking technologies",
    content: (
      <>
        <P>
          As of the date of this policy, this website does not use third-party analytics services, advertising pixels or
          session-recording tools, and our website code does not set cookies to track you. The website loads its fonts
          and assets from our own servers.
        </P>
        <P>
          Because we do not engage in cross-site tracking on this website, it does not currently respond differently to
          browser &ldquo;Do Not Track&rdquo; signals.
        </P>
        <Confirm>
          Re-check this section before launch and update it before adding any analytics, advertising pixel, tag manager,
          TrustedForm or similar script. If such tools are added, this section must describe them, and an opt-out
          mechanism (including honoring Global Privacy Control signals where required) may be needed.
        </Confirm>
      </>
    ),
  },
  {
    id: "third-party-services",
    title: "Third-party websites and services",
    content: (
      <>
        <P>
          This website may link to, or transmit information to, websites and services operated by others, including
          Freshway Media. Those third parties have their own privacy policies and terms. We are not responsible for
          their privacy practices, and we encourage you to read their policies before providing information to them.
        </P>
      </>
    ),
  },
  {
    id: "privacy-rights",
    title: "Your privacy rights",
    content: (
      <>
        {/* ATTORNEY REVIEW: whether CCPA/CPRA, other state laws or GLBA apply depends on revenue, data volumes,
            the share of revenue from selling/sharing personal information, and the company's legal status. A lead
            generation business that is paid for leads may meet the CCPA's "50% of revenue" threshold. */}
        <P>
          Depending on where you live and on whether a particular law applies to our business, you may have rights over
          your personal information. Whether a given law applies depends on factors such as our business activities,
          revenue, the volume of personal information we handle and our legal status, so not every right below is
          available in every situation.
        </P>
        <H3>California residents</H3>
        <P>
          Where the California Consumer Privacy Act, as amended by the California Privacy Rights Act (together, the
          &ldquo;CCPA&rdquo;), applies, California residents may have the right to:
        </P>
        <UL>
          <LI title="Know and access">the categories and specific pieces of personal information we have collected, the sources, our purposes, and the categories of third parties we disclose it to.</LI>
          <LI title="Delete">personal information we have collected from you, subject to legal exceptions.</LI>
          <LI title="Correct">inaccurate personal information.</LI>
          <LI title="Opt out of the sale or sharing">of personal information, where it is sold or shared.</LI>
          <LI title="Limit the use and disclosure of sensitive personal information,">where it is used for purposes beyond those the law permits.</LI>
          <LI title="Not be discriminated against">for exercising these rights.</LI>
        </UL>
        <Confirm>
          Confirm with counsel whether transmitting leads to Freshway Media is a &ldquo;sale&rdquo; or
          &ldquo;sharing&rdquo; under the CCPA. If it is, the website will likely need a &ldquo;Do Not Sell or Share My
          Personal Information&rdquo; link and process, a notice at collection on the application, and must honor
          Global Privacy Control signals.
        </Confirm>
        <H3>Residents of other states</H3>
        <P>
          A growing number of states have consumer privacy laws that may give residents rights such as access,
          correction, deletion, data portability, and opting out of targeted advertising, the sale of personal data or
          certain profiling. Where one of these laws applies to us, we will honor requests as that law requires,
          including any right to appeal a decision about your request.
        </P>
        <H3>Financial privacy laws</H3>
        <P>
          Some federal and state financial privacy laws, such as the Gramm-Leach-Bliley Act, apply to certain
          information depending on the roles of the companies involved. Where such a law applies to information about
          you, it may govern how that information is handled, and certain state privacy rights may not apply to it.
        </P>
        <H3>How to submit a request</H3>
        <P>
          To make a privacy request, email us at <Placeholder>{PH.contactEmail}</Placeholder> with the subject line
          &ldquo;Privacy Request,&rdquo; or write to us at <Placeholder>{PH.mailingAddress}</Placeholder>. Where required,
          you may also call <Placeholder>{PH.privacyPhone}</Placeholder>. Please tell us which right you want to exercise
          and the state you live in.
        </P>
        <P>
          We will need to verify your identity before acting on a request to know, correct or delete, usually by
          matching information you give us with information we hold. If we do not keep a database of application
          information, we may not hold information that can be accessed or deleted; in that case we will tell you so and,
          where appropriate, direct you to Freshway Media. You may use an authorized agent where the law allows; we may
          ask the agent for proof of authorization and may ask you to verify your identity directly. We will respond
          within the time required by applicable law.
        </P>
      </>
    ),
  },
  {
    id: "childrens-privacy",
    title: "Children's privacy",
    content: (
      <P>
        This website and our financial lead generation services are intended for adults. They are not directed to
        children under 13, and we do not knowingly collect personal information from children under 13. The loan
        application requires applicants to be at least 18. If you believe a child has provided us with personal
        information, contact us at <Placeholder>{PH.contactEmail}</Placeholder> and we will take appropriate steps,
        subject to applicable law.
      </P>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    content: (
      <P>
        We may update this Privacy Policy from time to time, for example when our practices, service providers or the
        law change. The &ldquo;Last updated&rdquo; date at the top shows when it was last revised. If we make material
        changes, we will provide notice as required by applicable law, such as a notice on this website. We review this
        policy at least once a year.
      </P>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    content: (
      <>
        <P>If you have questions about this Privacy Policy or our privacy practices, contact:</P>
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

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      current="privacy"
      eyebrow="Legal"
      title="Privacy Policy"
      intro={
        <p>
          How Signal Crest Media collects, uses and shares information submitted through this website, and how that
          information is transmitted to Freshway Media.
        </p>
      }
      sections={sections}
    />
  );
}
