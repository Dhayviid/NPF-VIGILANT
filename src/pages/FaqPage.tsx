import { useState } from 'react'
import { LuMinus, LuPlus } from 'react-icons/lu'
import { Link } from 'react-router-dom'

interface FaqQuestion {
  question: string
  answer: string
}

interface FaqGroup {
  title: string
  questions: FaqQuestion[]
}

interface FaqItemProps extends FaqQuestion {
  id: string
  isExpanded: boolean
  onToggle: (id: string) => void
}

const faqGroups: FaqGroup[] = [
  {
    title: 'Getting started',
    questions: [
      {
        question: 'What is NPFVigilant?',
        answer:
          'NPFVigilant is a platform intended to help users report suspected fraud and provide relevant information about incidents for review and appropriate follow-up.',
      },
      {
        question: 'Who can use NPFVigilant?',
        answer:
          'Individuals who need to report or seek assistance with suspected fraudulent activities may use the platform, subject to its eligibility requirements and Terms & Conditions.',
      },
      {
        question: 'Is NPFVigilant free to use?',
        answer:
          'Yes, it is free for all users. Please refer to the Terms of Use or contact customer support to confirm whether all services are free.',
      },
      {
        question: 'Do I need an account to report an incident?',
        answer:
          "Reporting requirements depend on NPFVigilant's current process. Check the incident-reporting page for instructions on whether registration or login is required.",
      },
    ],
  },
  {
    title: 'Reporting an incident',
    questions: [
      {
        question: 'Can I report a suspected fraud incident?',
        answer:
          'Yes. You can visit the NPFVigilant website, select Report an Incident, and follow the instructions to provide the incident details and any relevant supporting information.',
      },
      {
        question: 'What information should I provide when reporting an incident?',
        answer:
          'Provide as much accurate information as possible, such as the incident date, a description of what happened, relevant transaction references, and supporting evidence. Avoid submitting unnecessary personal information.',
      },
      {
        question: 'Can I report an incident if I do not have all the evidence?',
        answer:
          'You can prepare a report using the information available to you. Follow the instructions regarding required fields and additional evidence. Do not fabricate or guess missing details.',
      },
      {
        question: 'Can I report a suspected fraud incident that happened to someone else?',
        answer:
          "You may be able to submit information about an incident involving another person, subject to the platform's reporting rules. Only share information you are authorized to provide and avoid exposing another person's private information unnecessarily.",
      },
      {
        question: 'Can I submit more than one report?',
        answer:
          'If you need to report separate incidents, follow the platform’s submission instructions for each incident. If a report has already been submitted for the same incident, check whether you can update it rather than creating a duplicate.',
      },
      {
        question: 'Can I report suspicious phone numbers, bank accounts, or online profiles?',
        answer:
          'You may submit these details if the reporting form supports them. Include relevant evidence and ensure the information is accurate. Avoid publicly sharing unverified allegations or sensitive personal data.',
      },
    ],
  },
  {
    title: 'Tracking and follow-up',
    questions: [
      {
        question: 'What happens after I submit a report?',
        answer:
          'The report may be reviewed according to NPFVigilant procedures. Follow any confirmation instructions provided after submission. Do not assume that submitting a report automatically initiates an investigation or guarantees a particular outcome.',
      },
      {
        question: 'How can I track the status of my report?',
        answer:
          'Report tracking is available on the mobile application. Use the reference number or tracking details provided after submission. If you have not received tracking information, contact the official support team.',
      },
      {
        question: 'How long does it take to process a report?',
        answer:
          'Processing times may vary depending on the nature of the incident and the review required. Contact the appropriate support channel for guidance on expected timelines.',
      },
      {
        question: 'Can I update a report after submitting it?',
        answer:
          'If you have additional evidence or corrections, use the available update process or contact customer support for assistance.',
      },
      {
        question: 'What should I do if I submitted incorrect information?',
        answer:
          'Contact support as soon as possible and explain which information needs correction. Do not submit misleading information to replace the original report.',
      },
      {
        question: 'Does submitting a report guarantee that funds will be recovered?',
        answer:
          'No. Submitting a report does not guarantee the recovery of funds, identification of a suspect, or a particular investigative outcome. Contact your bank or payment provider immediately if you need assistance with a fraudulent transaction.',
      },
    ],
  },
  {
    title: 'Account and privacy',
    questions: [
      {
        question: 'How do I create an NPFVigilant account?',
        answer:
          'Download the app, provide the requested information, and follow the on-screen instructions to complete registration.',
      },
      {
        question: 'What should I do if I forget my password?',
        answer:
          'Use the password recovery option on the login page, if available, and follow the instructions to regain access to your account.',
      },
      {
        question: 'What should I do if I suspect someone has accessed my account?',
        answer:
          'Contact official support immediately and follow the recommended account-security steps. Never share your password, PIN, or one-time verification code with anyone.',
      },
      {
        question: 'Is my personal information safe on NPFVigilant?',
        answer:
          'NPFVigilant handles personal information in accordance with its published Privacy Policy and applicable data-protection requirements. Review the Privacy Policy to understand how your information is collected, used, stored, and shared.',
      },
      {
        question: 'Can I delete my account or request the removal of my personal information?',
        answer:
          'Contact the official support team or follow the applicable privacy-request process. Requests may be subject to legal, security, and record-retention requirements.',
      },
    ],
  },
  {
    title: 'Safety and support',
    questions: [
      {
        question: 'What should I do if I suspect I am being scammed?',
        answer:
          'Stop communicating with the suspected scammer, avoid sending additional money, preserve relevant evidence, and contact your bank or payment provider promptly if a transaction is involved. You can also report the incident through the appropriate official channels.',
      },
      {
        question: 'What should I do in an emergency?',
        answer:
          'Contact the appropriate NPF Vigilant customer service and give them accurate information about the incident and your location. Do not rely solely on a website report for urgent assistance.',
      },
      {
        question: 'How can I contact NPFVigilant support?',
        answer:
          'Use the official contact information published on the NPFVigilant website. Verify the contact details before sharing sensitive information.',
      },
      {
        question: 'What should I do if the incident-reporting form is not working?',
        answer:
          'Refresh the page, check your internet connection, and try again. If the problem persists, contact support and describe the issue without sending sensitive information through an unsecured channel.',
      },
    ],
  },
]

function FaqItem({ id, question, answer, isExpanded, onToggle }: FaqItemProps) {
  const triggerId = `${id}-trigger`

  return (
    <article className={`faq-card${isExpanded ? ' is-expanded' : ''}`}>
      <h3>
        <button
          aria-controls={id}
          aria-expanded={isExpanded}
          className="faq-question"
          id={triggerId}
          onClick={() => onToggle(id)}
          type="button"
        >
          <span>{question}</span>
          <span aria-hidden="true" className="faq-indicator">
            {isExpanded ? <LuMinus /> : <LuPlus />}
          </span>
        </button>
      </h3>
      <div
        aria-hidden={!isExpanded}
        aria-labelledby={triggerId}
        className={`faq-answer${isExpanded ? ' is-expanded' : ''}`}
        id={id}
        inert={!isExpanded}
        role="region"
      >
        <div className="faq-answer-inner">
          <p>{answer}</p>
        </div>
      </div>
    </article>
  )
}

export function FaqPage() {
  const [expandedQuestionId, setExpandedQuestionId] = useState<string | null>(null)

  function toggleQuestion(id: string) {
    setExpandedQuestionId((currentId) => (currentId === id ? null : id))
  }

  return (
    <>
      <section className="faq-intro">
        <p className="page-eyebrow">FAQ</p>
        <h1>A little clarity goes a long way.</h1>
        <p>Find answers about reporting, tracking, your account and privacy.</p>
      </section>

      <section className="section-shell faq-content">
        {faqGroups.map((group, groupIndex) => (
          <section className="faq-group" key={group.title}>
            <h2>{group.title}</h2>
            <div className="faq-list">
              {group.questions.map(({ question, answer }, questionIndex) => {
                const id = `faq-answer-${groupIndex}-${questionIndex}`

                return (
                  <FaqItem
                    answer={answer}
                    id={id}
                    isExpanded={expandedQuestionId === id}
                    key={question}
                    onToggle={toggleQuestion}
                    question={question}
                  />
                )
              })}
            </div>
          </section>
        ))}
        <div className="faq-contact">
          <h2>Still need help?</h2>
          <Link to="/contact" className="button button-primary">
            Contact us
          </Link>
        </div>
      </section>
    </>
  )
}
