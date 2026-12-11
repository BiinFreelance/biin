// Review with BIIN's legal adviser and replace placeholder contact/retention details before launch.
export const legalCopy = {
  status: "Pre-launch draft · review before publishing",
  contactLabel: "Questions about this page? Contact BIIN",
  privacy: {
    eyebrow: "Legal information",
    title: "Privacy",
    intro:
      "This draft explains the information the BIIN website is designed to handle. It must be reviewed and completed before the contact form is enabled in production.",
    sections: [
      {
        title: "Information you provide",
        paragraphs: [
          "The contact form asks for your name, work email, optional company, services of interest, indicative budget, message, timeline, and optional referral source. A hidden field helps us filter automated submissions.",
          "The newsletter form currently validates an email address but does not save it or subscribe anyone to a mailing list.",
        ],
      },
      {
        title: "How it is used",
        paragraphs: [
          "Contact details and project information are intended to help BIIN understand and respond to an enquiry. Technical request information is used to limit repeated submissions and diagnose delivery problems.",
          "When a contact webhook is configured, the form sends the enquiry to that destination. Until then, local preview submissions are written to the server console. The production form must remain unpublished until delivery and retention arrangements are confirmed.",
        ],
      },
      {
        title: "Hosting and measurement",
        paragraphs: [
          "The website is hosted on Vercel. If enabled for the project, Vercel Web Analytics collects aggregated page information without cookies, and Speed Insights measures performance. The site does not send form contents as analytics events.",
          "Hosting, webhook, and analytics providers may process technical information needed to run these services. Provider and retention details must be completed before launch.",
        ],
      },
      {
        title: "Questions and updates",
        paragraphs: [
          "Please contact BIIN with privacy questions or requests about information you have sent through this website. The public contact address and the final retention schedule are still to be confirmed.",
          "This draft will be updated when the production contact channel and analytics settings are finalized.",
        ],
      },
    ],
  },
  terms: {
    eyebrow: "Legal information",
    title: "Terms",
    intro:
      "These draft website terms describe how BIIN presents information here. They need review and approval before being used as final terms.",
    sections: [
      {
        title: "Website content",
        paragraphs: [
          "The site introduces BIIN's services and approach. Descriptions may change as the studio's offering develops.",
          "Client names, testimonials, case studies, team profiles, contact details, and selected figures are visibly marked as illustrative or placeholder material until approved. They should not be read as verified results or endorsements.",
        ],
      },
      {
        title: "Enquiries and projects",
        paragraphs: [
          "Sending an enquiry does not create a project agreement. Scope, fees, timelines, confidentiality, and deliverables would be agreed separately in a written proposal or contract.",
          "Budget ranges in the contact form help start a conversation. They are not published prices or a commitment to provide work at a particular fee.",
        ],
      },
      {
        title: "Use and availability",
        paragraphs: [
          "Please use the website lawfully and do not interfere with its operation. Links to external services are provided for convenience and may change.",
          "The website may be updated or temporarily unavailable. Do not rely on an illustrative example as a promise of a particular outcome.",
        ],
      },
      {
        title: "Questions",
        paragraphs: [
          "Contact BIIN if you have questions about the website or want to discuss a project. Final business identity and contact details must be added before launch.",
        ],
      },
    ],
  },
} as const;
