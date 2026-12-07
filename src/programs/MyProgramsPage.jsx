/*
 * My Programs — same card UI as My Courses (CustomMyCourseWidget + cardContainer).
 * Data: GET {LMS}/titaned/api/v1/programs/mine/
 * Primary CTA opens in-MFE progress at /my-programs/<slug>.
 */
import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { getConfig } from '@edx/frontend-platform';
import { getAuthenticatedHttpClient } from '@edx/frontend-platform/auth';
import { useIntl } from '@edx/frontend-platform/i18n';
import { Card, Spinner } from '@openedx/paragon';

import CustomNoCoursesView from 'containers/CoursesPanel/NoCoursesView/CustomNoCoursesView';
import ActionButton from 'containers/CourseCard/components/CourseCardActions/ActionButton';
import CustomDashboardLayoutWidget from 'plugins/CustomDashboardLayoutWidget/CustomDashboardLayoutWidget';
import messages from './messages';

const FALLBACK_IMAGE = 'https://www.generationsforpeace.org/wp-content/uploads/2018/03/empty.jpg';

const toLmsUrl = (pathOrUrl, lmsBase, fallbackPath = '') => {
  const value = (pathOrUrl || fallbackPath || '').trim();
  if (!value) { return ''; }
  if (/^https?:\/\//i.test(value)) { return value; }
  const path = value.startsWith('/') ? value : `/${value}`;
  return `${lmsBase}${path}`;
};

const ProgramCard = ({ row, formatMessage, formatDate, lmsBase }) => {
  const program = row.program || {};
  const slug = program.slug || '';
  const progressPath = slug ? `/my-programs/${slug}` : '/my-programs';
  const percent = row.progress_percent ?? program.progress_percent ?? 0;
  const image = toLmsUrl(program.image_url || program.image, lmsBase) || FALLBACK_IMAGE;
  const courseCount = program.course_count ?? (program.courses || []).length;
  const started = Number(percent) > 0 || row.status === 'completed';
  const hasCertificate = Boolean(row.certificate_uuid);
  const certUrl = hasCertificate
    ? `${lmsBase}/programs/certificates/${row.certificate_uuid}/`
    : null;

  // Same date style as My Courses cards (short month).
  const formatRunDate = (value) => (
    value && !Number.isNaN(new Date(value).getTime())
      ? formatDate(new Date(value), { year: 'numeric', month: 'short', day: 'numeric' })
      : null
  );
  const startDate = formatRunDate(program.start);
  const enrollStartDate = formatRunDate(program.enrollment_start);
  const programDates = [
    startDate && {
      key: 'start',
      text: formatMessage(messages.startsOn, { date: startDate }),
    },
    enrollStartDate && {
      key: 'enroll',
      text: formatMessage(messages.enrollmentOpens, { date: enrollStartDate }),
    },
  ].filter(Boolean);

  return (
    <Card className="cardContainer">
      <Card.ImageCap
        src={image}
        srcAlt={formatMessage(messages.coverAlt)}
        className="cardContainer-image"
      />
      <Card.Section className="text-center card-content-section">
        <div className="title-container">
          {/* Plain title like My Courses (CTA below navigates). */}
          <h6 className="card-title fw-bold" title={program.name}>{program.name}</h6>
          <section className="title-subsection">
            <div className="title-messages">
              <p className="text-muted small m-0">
                {formatMessage(messages.coursesCount, { count: courseCount })}
              </p>
            </div>
            {/* Spacer keeps the same 80/20 title row as My Courses (menu column). */}
            <div className="title-icon" aria-hidden="true" />
          </section>
          {programDates.length > 0 && (
            <p className="course-card-dates text-muted small m-0">
              {programDates.map(({ key, text }) => (
                <span key={key} className="course-card-dates__item">{text}</span>
              ))}
            </p>
          )}
        </div>
        <div className="cardContainer-buttons">
          {hasCertificate ? (
            <ActionButton as="a" href={certUrl}>
              {formatMessage(messages.viewCertificate)}
            </ActionButton>
          ) : (
            <ActionButton as={Link} to={progressPath}>
              {formatMessage(started ? messages.continueProgram : messages.viewProgress)}
            </ActionButton>
          )}
        </div>
      </Card.Section>
    </Card>
  );
};

const MyProgramsPage = () => {
  const { formatMessage, formatDate } = useIntl();
  const lmsBase = (getConfig().LMS_BASE_URL || '').replace(/\/$/, '');
  const [rows, setRows] = useState(null);
  const [failed, setFailed] = useState(false);
  const [pageTitle, setPageTitle] = useState(formatMessage(messages.pageTitle));
  const [exploreLabel, setExploreLabel] = useState(formatMessage(messages.exploreCoursesButton));
  const [explorePrompt, setExplorePrompt] = useState(formatMessage(messages.exploreCoursesPrompt));

  useEffect(() => {
    let alive = true;
    getAuthenticatedHttpClient()
      .get(`${lmsBase}/titaned/api/v1/programs/mine/`)
      .then((response) => {
        if (!alive) { return; }
        setRows(response.data?.results || []);
        const labels = response.data?.labels || {};
        if (labels.my) { setPageTitle(labels.my); }
        if (labels.explore) { setExploreLabel(labels.explore); }
        if (labels.plural) {
          setExplorePrompt(`Explore our ${String(labels.plural).toLowerCase()} to add them to your dashboard.`);
        }
      })
      .catch(() => {
        if (!alive) { return; }
        setFailed(true);
        setRows([]);
      });
    return () => { alive = false; };
  }, [lmsBase]);

  let content;
  if (rows === null) {
    content = (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '200px' }}>
        <Spinner animation="border" variant="primary" screenReaderText={formatMessage(messages.loading)} />
      </div>
    );
  } else if (failed) {
    content = (
      <CustomNoCoursesView
        formatMessage={formatMessage}
        messages={{
          ...messages,
          lookingForChallengePrompt: messages.loadFailed,
        }}
        buttonHref={`${lmsBase}/courses?kind=programs`}
        skipApi
      />
    );
  } else if (!rows.length) {
    content = (
      <CustomNoCoursesView
        formatMessage={formatMessage}
        messages={{
          ...messages,
          exploreCoursesPrompt: { ...messages.exploreCoursesPrompt, defaultMessage: explorePrompt },
          exploreCoursesButton: { ...messages.exploreCoursesButton, defaultMessage: exploreLabel },
        }}
        buttonHref={`${lmsBase}/courses?kind=programs`}
        skipApi
      />
    );
  } else {
    content = (
      <div className="course-list-wrapper">
        <div className="cardList-direction-alignment">
          {rows.map((row) => (
            <ProgramCard
              key={row.enrollment_id || row.program?.id}
              row={row}
              formatMessage={formatMessage}
              formatDate={formatDate}
              lmsBase={lmsBase}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
      </Helmet>
      {/* Same shell as My Courses (CustomDashboard). */}
      <div id="dashboard-container" className="d-flex flex-column px-2 pb-2 pt-0">
        <div id="dashboard-content">
          <CustomDashboardLayoutWidget>
            <div className="course-list-container">
              <div className="course-list-heading-container">
                <h2 className="course-list-title">{pageTitle}</h2>
              </div>
              {content}
            </div>
          </CustomDashboardLayoutWidget>
        </div>
      </div>
    </>
  );
};

export default MyProgramsPage;
