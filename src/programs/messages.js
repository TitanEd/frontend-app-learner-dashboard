import { defineMessages } from '@edx/frontend-platform/i18n';

const messages = defineMessages({
  pageTitle: {
    id: 'learnerDashboard.myPrograms.pageTitle',
    defaultMessage: 'My Programs',
    description: 'Browser tab and page heading for My Programs',
  },
  loading: {
    id: 'learnerDashboard.myPrograms.loading',
    defaultMessage: 'Loading programs…',
    description: 'Loading state for My Programs',
  },
  loadFailed: {
    id: 'learnerDashboard.myPrograms.loadFailed',
    defaultMessage: 'Could not load your programs. Try again.',
    description: 'Error when My Programs API fails',
  },
  // Keys match CustomNoCoursesView so empty My Programs reuses that exact UI.
  lookingForChallengePrompt: {
    id: 'learnerDashboard.myPrograms.lookingForChallengePrompt',
    defaultMessage: 'Looking for a new challenge?',
    description: 'Empty My Programs heading — same as empty My Courses',
  },
  exploreCoursesPrompt: {
    id: 'learnerDashboard.myPrograms.exploreCoursesPrompt',
    defaultMessage: 'Explore our programs to add them to your dashboard.',
    description: 'Empty My Programs subtext — same layout as empty My Courses',
  },
  exploreCoursesButton: {
    id: 'learnerDashboard.myPrograms.exploreCoursesButton',
    defaultMessage: 'Explore programs',
    description: 'Empty My Programs CTA — same button style as Explore courses',
  },
  typeFree: {
    id: 'learnerDashboard.myPrograms.typeFree',
    defaultMessage: 'Free',
    description: 'Badge for free program enrollment',
  },
  typePaid: {
    id: 'learnerDashboard.myPrograms.typePaid',
    defaultMessage: 'Paid',
    description: 'Badge for paid program enrollment',
  },
  typeInvite: {
    id: 'learnerDashboard.myPrograms.typeInvite',
    defaultMessage: 'Invite',
    description: 'Badge for invitation program enrollment',
  },
  viewCertificate: {
    id: 'learnerDashboard.myPrograms.viewCertificate',
    defaultMessage: 'View Certificate',
    description: 'Primary button when a program certificate is ready',
  },
  aboutProgram: {
    id: 'learnerDashboard.myPrograms.about',
    defaultMessage: 'About',
    description: 'Secondary link to the program about page',
  },
  progressLabel: {
    id: 'learnerDashboard.myPrograms.progress',
    defaultMessage: 'Progress: {percent}%',
    description: 'Per-program progress line on a card',
  },
  coursesCount: {
    id: 'learnerDashboard.myPrograms.coursesCount',
    defaultMessage: '{count, plural, one {# course} other {# courses}}',
    description: 'Number of courses in a program card',
  },
  viewProgress: {
    id: 'learnerDashboard.myPrograms.viewProgress',
    defaultMessage: 'View Progress',
    description: 'Primary button on a program card — opens program progress',
  },
  continueProgram: {
    id: 'learnerDashboard.myPrograms.continue',
    defaultMessage: 'Continue Program',
    description: 'Primary button when the learner has started a program',
  },
  coverAlt: {
    id: 'learnerDashboard.myPrograms.coverAlt',
    defaultMessage: 'Program cover',
    description: 'Alt text for program card image',
  },
  statusActive: {
    id: 'learnerDashboard.myPrograms.statusActive',
    defaultMessage: 'Active',
    description: 'Enrollment status label',
  },
  statusCompleted: {
    id: 'learnerDashboard.myPrograms.statusCompleted',
    defaultMessage: 'Completed',
    description: 'Enrollment status label when program is finished',
  },
  startsOn: {
    id: 'learnerDashboard.myPrograms.startsOn',
    defaultMessage: 'Starts {date}',
    description: 'Program start date on a card — same pattern as course cards',
  },
  endsOn: {
    id: 'learnerDashboard.myPrograms.endsOn',
    defaultMessage: 'Ends {date}',
    description: 'Program end date on a card — same pattern as course cards',
  },
  enrollmentOpens: {
    id: 'learnerDashboard.myPrograms.enrollmentOpens',
    defaultMessage: 'Enrollment opens {date}',
    description: 'Program enrollment start date on a My Programs card',
  },
});

export default messages;
