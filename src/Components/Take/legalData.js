/* Privacy Policy and Terms of Use text (from TAKE_Limited_Privacy_Policy.pdf and TAKE_Limited_Terms_of_Use.pdf).
   Each section: { id, heading, body: [paragraph | { list: [...] } | { html: <jsx> }] }.
   To change the wording, edit it here; the pages update by themselves. */

export const CONTACT = {
  officer: 'Ms. Vandana Gupta',
  role: 'Company Secretary & Compliance Officer',
  address: 'No. B3, No. 9, B Block, Alsa Arcade, 3rd Floor, 2nd Avenue, Anna Nagar East, Chennai – 600102, Tamil Nadu, India',
  email: 'secretarial@takelimited.com',
  phone: '+91 81086 18322',
  tel: '+918108618322',
};

export const privacy = {
  title: 'Privacy Policy',
  intro: [
    'TAKE Limited ("TAKE", "we", "us" or "our") respects your privacy. This Privacy Policy explains how we collect, use and protect personal information when you visit www.takelimited.com (the "Website").',
    'This policy applies only to this Website. Our Take.Health platform (www.take.health) has its own privacy policy.',
  ],
  sections: [
    { id: 'information-we-collect', heading: 'Information we collect', body: [
      { lead: 'Information you give us.', text: 'When you contact us, send an investor query or apply for a job, we may collect your name, email address, phone number, organisation, your message, shareholding details (such as your folio number or DP ID and Client ID) for investor queries and, for job applications, your CV.' },
      { lead: 'Information collected automatically.', text: 'When you browse the Website, we may collect your IP address, browser type, device information and the pages you visit, using cookies and similar technologies.' },
      'We do not collect health information, financial account details or passwords through this Website.',
    ] },
    { id: 'how-we-use', heading: 'How we use your information', body: [
      'We use your information to:',
      { list: ['respond to your queries and requests;', 'communicate with investors and shareholders;', 'review job applications;', 'operate, secure and improve the Website; and', 'comply with applicable laws and regulatory requirements.'] },
    ] },
    { id: 'cookies', heading: 'Cookies', body: [
      // PDF placeholder "[Google Analytics – replace with the tools actually used]" left out until Legal confirms the tool
      'We use essential cookies to make the Website work properly, and analytics cookies to understand how visitors use the Website. When you first visit, a cookie banner lets you accept or decline non-essential cookies. You can block or delete cookies through your browser settings, but some parts of the Website may not work as intended.',
    ] },
    { id: 'sharing', heading: 'Sharing your information', body: [
      'We do not sell your personal information. We may share it only with:',
      { list: ['service providers who host or support the Website, under confidentiality obligations;', 'our Registrar and Share Transfer Agent, MUFG Intime India Private Limited, for shareholder matters;', 'government authorities, regulators, stock exchanges or courts, where required by law; and', 'a successor entity in the event of a merger, acquisition or restructuring.'] },
      'Shareholder records are maintained by our Registrar and Share Transfer Agent and the depositories under their own policies.',
    ] },
    { id: 'transfers', heading: 'Data transfers outside India', body: [
      'Our website hosting, form and analytics providers may store or process your information on servers outside India. Where this happens, we take reasonable steps to protect it and transfer it only as permitted under Indian law.',
    ] },
    { id: 'retention', heading: 'Data retention', body: [
      'We keep personal information only for as long as needed for the purposes described above, or as required by law.',
    ] },
    { id: 'security', heading: 'Security', body: [
      'We follow reasonable security practices to protect your information. However, no method of transmission over the internet is completely secure, and we cannot guarantee absolute security.',
    ] },
    { id: 'your-rights', heading: 'Your rights', body: [
      'Subject to applicable law, including the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023, you may:',
      { list: ['ask to access, correct or update your personal information;', 'ask us to erase your personal information;', 'withdraw any consent you have given (this will not affect processing done before withdrawal);', 'nominate another person to exercise these rights on your behalf if you die or become incapable of doing so; and', 'raise a grievance with us about how your information is handled.'] },
      'To make a request, write to our Grievance Officer using the details below. If you are not satisfied with our response, you may approach the Data Protection Board of India.',
    ] },
    { id: 'links', heading: 'Links to other websites', body: [
      'The Website may link to third-party websites, such as those of stock exchanges or our Registrar. We are not responsible for their content or privacy practices.',
    ] },
    { id: 'children', heading: 'Children', body: [
      'The Website is not intended for children under 18, and we do not knowingly collect their personal information.',
    ] },
    { id: 'changes', heading: 'Changes to this policy', body: [
      'We may update this Privacy Policy from time to time. The updated version will be posted on this page.',
    ] },
    { id: 'grievance-officer', heading: 'Grievance Officer and contact', officer: true, body: [
      'We will respond to your request within 30 days.',
    ] },
  ],
};

export const terms = {
  title: 'Terms of Use',
  intro: [
    'These Terms of Use govern your use of www.takelimited.com (the "Website"), operated by TAKE Limited (CIN: L72100TN2000PLC046338), having its registered office at No. B3, No. 9, B Block, Alsa Arcade, 3rd Floor, 2nd Avenue, Anna Nagar East, Chennai – 600102, Tamil Nadu, India ("TAKE", "we", "us" or "our").',
    'By using the Website, you agree to these Terms. If you do not agree, please do not use the Website.',
  ],
  sections: [
    { id: 'about', heading: 'About this Website', body: [
      'The Website provides general information about TAKE, its businesses and investor matters. Our products and platforms, such as take.health, are governed by their own terms and policies.',
    ] },
    { id: 'no-medical-advice', heading: 'No medical advice', body: [
      'Nothing on the Website is medical advice, diagnosis or treatment. Always consult a qualified healthcare professional about any health concern.',
    ] },
    { id: 'no-investment-advice', heading: 'No investment advice', body: [
      'Information on the Website about our financial results, shares or business is for general information only. It is not an offer, solicitation or recommendation to buy or sell any securities. The disclosures filed by us with BSE Limited and the National Stock Exchange of India Limited are the official and authoritative source.',
    ] },
    { id: 'forward-looking', heading: 'Forward-looking statements', body: [
      'Some statements on the Website about our plans, objectives, expectations or future performance are forward-looking. They involve risks and uncertainties, and actual results may differ materially. We are under no obligation to update or revise these statements, except as required by law.',
    ] },
    { id: 'intellectual-property', heading: 'Intellectual property', body: [
      'All content on the Website, including text, graphics, logos and the TAKE name, is owned by or licensed to TAKE. You may view, download and print content for your personal, non-commercial use, provided you do not modify it and you keep all copyright and other notices. Any other use requires our prior written permission.',
    ] },
    { id: 'acceptable-use', heading: 'Acceptable use', body: [
      'You agree not to:',
      { list: ['use the Website for any unlawful purpose;', 'attempt to gain unauthorised access to the Website or its systems;', "interfere with the Website's operation or upload viruses or harmful code;", 'scrape, copy or extract content using automated tools; or', 'submit false or misleading information.'] },
    ] },
    { id: 'information-you-send', heading: 'Information you send us', body: [
      { privacyLink: true },
    ] },
    { id: 'third-party-links', heading: 'Third-party links', body: [
      'The Website may link to third-party websites. These links are provided for convenience only. We do not control and are not responsible for their content.',
    ] },
    { id: 'disclaimer', heading: 'Disclaimer', body: [
      'The Website and its content are provided on an "as is" and "as available" basis. While we try to keep the information accurate and up to date, we make no warranties about its completeness, accuracy or availability.',
    ] },
    { id: 'limitation-of-liability', heading: 'Limitation of liability', body: [
      // PDF also has "In all other cases, our total liability to you will not exceed ₹[amount to be set by Legal]." - add it once Legal sets the amount
      'To the fullest extent permitted by law, TAKE, its directors and employees will not be liable for any indirect, incidental or consequential loss or damage arising from your use of, or reliance on, the Website.',
    ] },
    { id: 'changes', heading: 'Changes to these Terms', body: [
      'We may update these Terms from time to time. The updated version will be posted on this page. Continued use of the Website means you accept the updated Terms.',
    ] },
    { id: 'severability', heading: 'Severability', body: [
      'If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions will continue in full force and effect.',
    ] },
    { id: 'governing-law', heading: 'Governing law', body: [
      'These Terms are governed by the laws of India. The courts at Chennai, Tamil Nadu shall have exclusive jurisdiction over any dispute arising from them.',
    ] },
    { id: 'contact', heading: 'Contact', body: [{ contactLine: true }] },
  ],
};
