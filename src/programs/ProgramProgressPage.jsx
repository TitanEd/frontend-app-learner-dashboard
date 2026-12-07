/*
 * Program progress in the learner dashboard — same board widgets as the home
 * dashboard (tb-widget / tb-continue / tb-bar / tb-course). No custom brand CSS.
 *
 * Layout: overall progress full width; below, courses (60%) + instructors (40%).
 * Courses paginate at 5/page; instructors at 3/page (Paragon Pagination).
 */
import React, { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getConfig } from '@edx/frontend-platform';
import { getAuthenticatedHttpClient } from '@edx/frontend-platform/auth';
import { useIntl } from '@edx/frontend-platform/i18n';
import {
  Button, Container, Icon, Pagination, Spinner,
} from '@openedx/paragon';
import {
  ArrowBack, CheckCircle, EmojiEvents, HourglassEmpty, PlayCircle, TrendingUp,
} from '@openedx/paragon/icons';

import messages from './progressMessages';
import '../dashboardBoard/style.scss';

const COURSE_PAGE_SIZE = 5;
const INSTRUCTOR_PAGE_SIZE = 3;

const Bar = ({ percent, label }) => (
  <span className="tb-bar" role="img" aria-label={label}>
    <span
      className="tb-bar__fill"
      style={{ inlineSize: `${Math.max(0, Math.min(100, percent || 0))}%` }}
    />
  </span>
);

const absoluteUrl = (lmsBase, value) => {
  if (!value) { return ''; }
  if (/^https?:\/\//i.test(value)) { return value; }
  return `${lmsBase}${value.startsWith('/') ? value : `/${value}`}`;
};

const courseActionLabel = (formatMessage, course) => {
  if (course.status === 'completed') { return formatMessage(messages.reviewCourse); }
  if (course.status === 'in_progress' || (course.course_progress_percent || 0) > 0) {
    return formatMessage(messages.resumeCourse);
  }
  return formatMessage(messages.startCourse);
};

const courseStatusLabel = (formatMessage, course) => {
  if (course.status === 'completed') { return formatMessage(messages.statusCompleted); }
  if (course.status === 'in_progress') { return formatMessage(messages.statusInProgress); }
  return formatMessage(messages.statusNotStarted);
};

const ProgramProgressPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { formatMessage } = useIntl();
  const lmsBase = (getConfig().LMS_BASE_URL || '').replace(/\/$/, '');
  const [payload, setPayload] = useState(null);
  const [failed, setFailed] = useState(false);
  const [coursePage, setCoursePage] = useState(1);
  const [instructorPage, setInstructorPage] = useState(1);

  useEffect(() => {
    let alive = true;
    setPayload(null);
    setFailed(false);
    setCoursePage(1);
    setInstructorPage(1);
    getAuthenticatedHttpClient()
      .get(`${lmsBase}/titaned/api/v1/programs/mine/${encodeURIComponent(slug)}/`)
      .then((response) => {
        if (!alive) { return; }
        setPayload(response.data);
      })
      .catch((error) => {
        if (!alive) { return; }
        if (error?.response?.status === 403) {
          window.location.assign(`${lmsBase}/programs/${encodeURIComponent(slug)}/`);
          return;
        }
        setFailed(true);
      });
    return () => { alive = false; };
  }, [lmsBase, slug]);

  const courses = (payload && payload.progress && payload.progress.courses) || [];
  const coursePageCount = Math.max(1, Math.ceil(courses.length / COURSE_PAGE_SIZE));
  const currentCoursePage = Math.min(coursePage, coursePageCount);
  const pagedCourses = useMemo(() => {
    const start = (currentCoursePage - 1) * COURSE_PAGE_SIZE;
    return courses.slice(start, start + COURSE_PAGE_SIZE);
  }, [courses, currentCoursePage]);

  const instructors = useMemo(() => {
    const raw = payload?.program?.instructors;
    if (!Array.isArray(raw)) { return []; }
    return raw
      .map((person) => ({
        name: (person && person.name) || '',
        description: (person && (person.description || person.title)) || '',
        image: absoluteUrl(lmsBase, (person && (person.image || person.image_url)) || ''),
      }))
      .filter((person) => person.name);
  }, [lmsBase, payload]);
  const instructorPageCount = Math.max(1, Math.ceil(instructors.length / INSTRUCTOR_PAGE_SIZE));
  const currentInstructorPage = Math.min(instructorPage, instructorPageCount);
  const pagedInstructors = useMemo(() => {
    const start = (currentInstructorPage - 1) * INSTRUCTOR_PAGE_SIZE;
    return instructors.slice(start, start + INSTRUCTOR_PAGE_SIZE);
  }, [instructors, currentInstructorPage]);

  if (!payload && !failed) {
    return (
      <div className="tb-state">
        <Spinner animation="border" variant="primary" screenReaderText={formatMessage(messages.loading)} />
      </div>
    );
  }

  if (failed || !payload) {
    return (
      <div className="tb-state" role="alert">
        <p>{formatMessage(messages.loadFailed)}</p>
        <Button variant="outline-primary" onClick={() => navigate('/my-programs')}>
          {formatMessage(messages.backToMyPrograms)}
        </Button>
      </div>
    );
  }

  const program = payload.program || {};
  const progress = payload.progress || {};
  const pct = progress.progress_percent ?? 0;
  const done = progress.completed_courses ?? 0;
  const inProgress = progress.in_progress_courses ?? 0;
  const notStarted = progress.not_started_courses ?? 0;
  const total = progress.total_courses ?? 0;
  const pageTitle = payload.labels?.progress || formatMessage(messages.pageTitle);
  const myLabel = payload.labels?.my || formatMessage(messages.myPrograms);
  const aboutHref = absoluteUrl(lmsBase, program.about_url);
  const hasInstructors = instructors.length > 0;
  const paginationLabels = {
    previous: formatMessage(messages.pagePrevious),
    next: formatMessage(messages.pageNext),
    page: formatMessage(messages.pageWord),
    currentPage: formatMessage(messages.pageCurrent),
    pageOfCount: formatMessage(messages.pageOf),
  };
  const statusMetrics = [
    { title: formatMessage(messages.completed), value: done, icon: CheckCircle, tone: 'success' },
    { title: formatMessage(messages.inProgress), value: inProgress, icon: PlayCircle, tone: 'warning' },
    { title: formatMessage(messages.notStarted), value: notStarted, icon: HourglassEmpty, tone: 'info' },
  ];

  return (
    <>
      <Helmet>
        <title>{`${pageTitle}: ${program.name || slug}`}</title>
      </Helmet>
      <Container fluid size="xl" className="dashboard-main-content">
        <div className="course-list-heading-container mb-3">
          <div>
            <Button
              as={Link}
              to="/my-programs"
              variant="link"
              className="px-0 mb-2"
              iconBefore={ArrowBack}
            >
              {myLabel}
            </Button>
            <h1 className="dashboard-header mb-1">{program.name}</h1>
            <p className="tb-muted mb-0">{pageTitle}</p>
          </div>
          <div className="course-filter-controls-container d-flex flex-column align-items-stretch gap-2">
            {aboutHref && (
              <Button as="a" href={aboutHref} variant="outline-primary">
                {formatMessage(messages.aboutProgram)}
              </Button>
            )}
            {payload.certificate_url && (
              <Button as="a" href={payload.certificate_url} variant="outline-primary" iconBefore={EmojiEvents}>
                {formatMessage(messages.viewCertificate)}
              </Button>
            )}
          </div>
        </div>

        <div className="tb-board">
          <div className="tb-metrics mb-4" aria-label={formatMessage(messages.summaryLabel)}>
            {statusMetrics.map((metric) => (
              <div key={metric.title} className={`tb-metric tb-tone-${metric.tone}`}>
                <span className="tb-metric__icon"><Icon src={metric.icon} /></span>
                <div className="tb-metric__body">
                  <span className="tb-metric__title">{metric.title}</span>
                  <strong className="tb-metric__value">{metric.value}</strong>
                </div>
              </div>
            ))}
          </div>

          <div className="tb-widgets mb-4">
            <article className="tb-widget tb-widget--full">
              <header className="tb-widget__head">
                <span className="tb-widget__icon"><Icon src={TrendingUp} /></span>
                <h2>{formatMessage(messages.overallProgress)}</h2>
              </header>
              <div className="tb-widget__body">
                <div className="tb-continue__text">
                  <strong className="tb-metric__value">{pct}%</strong>
                  <Bar
                    percent={pct}
                    label={formatMessage(messages.courseProgress, { percent: pct })}
                  />
                  <span className="tb-muted">
                    {formatMessage(messages.coursesComplete, { done, total })}
                  </span>
                </div>
              </div>
            </article>
          </div>

          <div className={`tb-prog-layout${hasInstructors ? ' tb-prog-layout--split' : ''}`}>
            <div className="tb-prog-layout__main">
              <div className="tb-widgets">
                <article className="tb-widget tb-widget--full">
                  <header className="tb-widget__head">
                    <span className="tb-widget__icon"><Icon src={PlayCircle} /></span>
                    <h2>{formatMessage(messages.coursesHeading)}</h2>
                  </header>
                  <div className="tb-widget__body">
                    {!courses.length ? (
                      <p className="tb-muted mb-0">{formatMessage(messages.noCourses)}</p>
                    ) : (
                      <>
                        <ul className="tb-rows tb-prog-courses">
                          {pagedCourses.map((course) => {
                            const coursePct = course.course_progress_percent || 0;
                            const href = course.start_url || course.home_url;
                            const image = absoluteUrl(lmsBase, course.image);
                            return (
                              <li key={course.course_id} className="tb-continue">
                                {image ? (
                                  <img className="tb-continue__image" src={image} alt="" />
                                ) : (
                                  <span className="tb-continue__image tb-continue__image--empty" aria-hidden="true" />
                                )}
                                <div className="tb-continue__text">
                                  <strong className="tb-continue__title">
                                    <a href={href}>{course.display_name}</a>
                                  </strong>
                                  {course.short_description ? (
                                    <p className="tb-continue__desc">{course.short_description}</p>
                                  ) : null}
                                  <span className="tb-course__chips">
                                    <span className="tb-chip">{courseStatusLabel(formatMessage, course)}</span>
                                    <span className="tb-course__percent">{coursePct}%</span>
                                  </span>
                                  <Bar
                                    percent={coursePct}
                                    label={formatMessage(messages.courseProgress, { percent: coursePct })}
                                  />
                                </div>
                                <Button as="a" href={href} variant="primary">
                                  {courseActionLabel(formatMessage, course)}
                                </Button>
                              </li>
                            );
                          })}
                        </ul>
                        {coursePageCount > 1 && (
                          <div className="tb-prog-pager mt-3">
                            <span className="tb-muted" aria-live="polite">
                              {formatMessage(messages.pageRange, {
                                from: ((currentCoursePage - 1) * COURSE_PAGE_SIZE) + 1,
                                to: Math.min(currentCoursePage * COURSE_PAGE_SIZE, courses.length),
                                total: courses.length,
                              })}
                            </span>
                            <Pagination
                              paginationLabel={formatMessage(messages.paginationLabel)}
                              pageCount={coursePageCount}
                              currentPage={currentCoursePage}
                              onPageSelect={setCoursePage}
                              buttonLabels={paginationLabels}
                            />
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </article>
              </div>
            </div>

            {hasInstructors && (
              <aside className="tb-prog-layout__info" aria-label={formatMessage(messages.meetInstructors)}>
                <h2 className="tb-prog-instructors__title">{formatMessage(messages.meetInstructors)}</h2>
                <ul className="tb-prog-instructors">
                  {pagedInstructors.map((person) => (
                    <li key={`${person.name}-${person.image}`} className="tb-prog-instructors__item">
                      {person.image ? (
                        <img className="tb-prog-instructors__photo" src={person.image} alt="" />
                      ) : (
                        <span className="tb-prog-instructors__photo tb-prog-instructors__photo--empty" aria-hidden="true" />
                      )}
                      <div className="tb-prog-instructors__copy">
                        <strong>{person.name}</strong>
                        {person.description ? <span className="tb-muted">{person.description}</span> : null}
                      </div>
                    </li>
                  ))}
                </ul>
                {instructorPageCount > 1 && (
                  <div className="tb-prog-pager mt-3">
                    <span className="tb-muted" aria-live="polite">
                      {formatMessage(messages.pageRange, {
                        from: ((currentInstructorPage - 1) * INSTRUCTOR_PAGE_SIZE) + 1,
                        to: Math.min(currentInstructorPage * INSTRUCTOR_PAGE_SIZE, instructors.length),
                        total: instructors.length,
                      })}
                    </span>
                    <Pagination
                      paginationLabel={formatMessage(messages.instructorsPaginationLabel)}
                      pageCount={instructorPageCount}
                      currentPage={currentInstructorPage}
                      onPageSelect={setInstructorPage}
                      buttonLabels={paginationLabels}
                    />
                  </div>
                )}
              </aside>
            )}
          </div>
        </div>
      </Container>
    </>
  );
};

export default ProgramProgressPage;
