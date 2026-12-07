import { defineMessages } from '@edx/frontend-platform/i18n';

const messages = defineMessages({
  pageTitle: {
    id: 'learnerDashboard.programProgress.pageTitle',
    defaultMessage: 'Program Progress',
    description: 'Heading for program progress in the learner dashboard',
  },
  loading: {
    id: 'learnerDashboard.programProgress.loading',
    defaultMessage: 'Loading progress…',
    description: 'Loading state for program progress',
  },
  loadFailed: {
    id: 'learnerDashboard.programProgress.loadFailed',
    defaultMessage: 'Could not load this program’s progress.',
    description: 'Error state for program progress',
  },
  backToMyPrograms: {
    id: 'learnerDashboard.programProgress.back',
    defaultMessage: 'Back to My Programs',
    description: 'Link back to the My Programs list',
  },
  myPrograms: {
    id: 'learnerDashboard.programProgress.myPrograms',
    defaultMessage: 'My Programs',
    description: 'Fallback label for My Programs breadcrumb',
  },
  aboutProgram: {
    id: 'learnerDashboard.programProgress.about',
    defaultMessage: 'About program',
    description: 'Link to the public program about page',
  },
  viewCertificate: {
    id: 'learnerDashboard.programProgress.certificate',
    defaultMessage: 'View certificate',
    description: 'Open the earned program certificate',
  },
  summaryLabel: {
    id: 'learnerDashboard.programProgress.summary',
    defaultMessage: 'Progress summary',
    description: 'Aria label for the progress metric tiles',
  },
  overallProgress: {
    id: 'learnerDashboard.programProgress.overall',
    defaultMessage: 'Overall progress',
    description: 'Metric tile title',
  },
  coursesComplete: {
    id: 'learnerDashboard.programProgress.coursesComplete',
    defaultMessage: '{done} of {total} courses complete',
    description: 'Completed courses under the overall progress meter',
  },
  completed: {
    id: 'learnerDashboard.programProgress.completed',
    defaultMessage: 'Completed',
    description: 'Metric tile for completed courses',
  },
  inProgress: {
    id: 'learnerDashboard.programProgress.inProgress',
    defaultMessage: 'In progress',
    description: 'Metric tile for in-progress courses',
  },
  notStarted: {
    id: 'learnerDashboard.programProgress.notStarted',
    defaultMessage: 'Not started',
    description: 'Metric tile for not-started courses',
  },
  continueLearning: {
    id: 'learnerDashboard.programProgress.continueLearning',
    defaultMessage: 'Continue learning',
    description: 'Next-course callout title',
  },
  coursesHeading: {
    id: 'learnerDashboard.programProgress.coursesHeading',
    defaultMessage: 'Courses in this program',
    description: 'Section heading for the course list',
  },
  noCourses: {
    id: 'learnerDashboard.programProgress.noCourses',
    defaultMessage: 'This program has no courses yet.',
    description: 'Empty course list on progress page',
  },
  startCourse: {
    id: 'learnerDashboard.programProgress.startCourse',
    defaultMessage: 'Start',
    description: 'Primary action when a course is not started',
  },
  resumeCourse: {
    id: 'learnerDashboard.programProgress.resumeCourse',
    defaultMessage: 'Resume',
    description: 'Primary action when a course is in progress',
  },
  reviewCourse: {
    id: 'learnerDashboard.programProgress.reviewCourse',
    defaultMessage: 'Review',
    description: 'Primary action when a course is completed',
  },
  courseProgress: {
    id: 'learnerDashboard.programProgress.courseProgress',
    defaultMessage: '{percent}% complete',
    description: 'Accessible label for a course progress bar',
  },
  statusCompleted: {
    id: 'learnerDashboard.programProgress.statusCompleted',
    defaultMessage: 'Completed',
    description: 'Course status badge',
  },
  statusInProgress: {
    id: 'learnerDashboard.programProgress.statusInProgress',
    defaultMessage: 'In progress',
    description: 'Course status badge',
  },
  statusNotStarted: {
    id: 'learnerDashboard.programProgress.statusNotStarted',
    defaultMessage: 'Not started',
    description: 'Course status badge',
  },
  startsOn: {
    id: 'learnerDashboard.programProgress.startsOn',
    defaultMessage: 'Starts {date}',
    description: 'Shown when a course has not opened yet',
  },
  meetInstructors: {
    id: 'learnerDashboard.programProgress.meetInstructors',
    defaultMessage: 'Meet your instructors',
    description: 'Heading for instructors on the program progress page',
  },
  paginationLabel: {
    id: 'learnerDashboard.programProgress.pagination',
    defaultMessage: 'Courses pages',
    description: 'Accessible label for course list pagination',
  },
  instructorsPaginationLabel: {
    id: 'learnerDashboard.programProgress.instructorsPagination',
    defaultMessage: 'Instructors pages',
    description: 'Accessible label for instructor list pagination',
  },
  pageRange: {
    id: 'learnerDashboard.programProgress.pageRange',
    defaultMessage: '{from} to {to} of {total}',
    description: 'Course list page range summary',
  },
  pagePrevious: {
    id: 'learnerDashboard.programProgress.pagePrevious',
    defaultMessage: 'Previous',
    description: 'Previous page button',
  },
  pageNext: {
    id: 'learnerDashboard.programProgress.pageNext',
    defaultMessage: 'Next',
    description: 'Next page button',
  },
  pageWord: {
    id: 'learnerDashboard.programProgress.pageWord',
    defaultMessage: 'Page',
    description: 'Pagination page word',
  },
  pageCurrent: {
    id: 'learnerDashboard.programProgress.pageCurrent',
    defaultMessage: 'Current page',
    description: 'Pagination current page label',
  },
  pageOf: {
    id: 'learnerDashboard.programProgress.pageOf',
    defaultMessage: 'of',
    description: 'Pagination of separator',
  },
});

export default messages;
