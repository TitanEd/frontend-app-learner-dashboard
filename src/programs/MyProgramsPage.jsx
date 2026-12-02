/*
 * My Programs — same shell and card grid as My Courses (learner dashboard).
 * Data: GET {LMS}/titaned/api/v1/programs/mine/
 * Primary CTA opens /programs/<slug>/progress/ on the LMS.
 */
import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { getConfig } from '@edx/frontend-platform';
import { getAuthenticatedHttpClient } from '@edx/frontend-platform/auth';
import { useIntl } from '@edx/frontend-platform/i18n';
import {
  Button, Card, Spinner,
} from '@openedx/paragon';

import CustomNoCoursesView from 'containers/CoursesPanel/NoCoursesView/CustomNoCoursesView';
import messages from './messages';
import './style.scss';

const FALLBACK_IMAGE = 'https://www.generationsforpeace.org/wp-content/uploads/2018/03/empty.jpg';

/** API returns LMS-relative paths; always resolve them against the LMS origin. */
const toLmsUrl = (pathOrUrl, lmsBase, fallbackPath) => {
  const value = (pathOrUrl || fallbackPath || '').trim();
  if (!value) {
    return lmsBase;
  }
  if (/^https?:\/\//i.test(value)) {
    return value;
  }
  const path = value.startsWith('/') ? value : `/${value}`;
  return `${lmsBase}${path}`;
};

const programUrls = (program, lmsBase, certificateUuid) => {
  const slug = program?.slug || '';
  const about = toLmsUrl(
    program?.about_url,
    lmsBase,
    slug ? `/programs/${slug}/` : '/',
  );
  const progress = toLmsUrl(
    program?.progress_url,
    lmsBase,
    slug ? `/programs/${slug}/progress/` : about.replace(lmsBase, '') || '/',
  );
  const certificate = certificateUuid
    ? `${lmsBase}/programs/certificates/${certificateUuid}/`
    : null;
  return { about, progress, certificate };
};

const statusLabel = (status, formatMessage) => {
  if (status === 'completed') {
    return formatMessage(messages.statusCompleted);
  }
  return formatMessage(messages.statusActive);
};

const typeLabel = (enrollmentType, formatMessage) => {
  if (enrollmentType === 'paid') {
    return formatMessage(messages.typePaid);
  }
  if (enrollmentType === 'invitation') {
    return formatMessage(messages.typeInvite);
  }
  return formatMessage(messages.typeFree);
};

const ProgramCard = ({ row, formatMessage, lmsBase }) => {
  const program = row.program || {};
  const { progress, certificate } = programUrls(program, lmsBase, row.certificate_uuid);
  const percent = row.progress_percent ?? program.progress_percent ?? 0;
  const image = toLmsUrl(program.image_url || program.image, lmsBase, '') || FALLBACK_IMAGE;
  const courseCount = program.course_count ?? (program.courses || []).length;
  const enrollmentType = program.enrollment_type || row.source || 'free';
  const started = Number(percent) > 0 || row.status === 'completed';
  const ctaLabel = certificate
    ? formatMessage(messages.viewCertificate)
    : (started
      ? formatMessage(messages.continueProgram)
      : formatMessage(messages.viewProgress));
  const ctaHref = certificate || progress;

  return (
    <Card className="cardContainer program-card">
      <a href={progress} className="program-card__media" tabIndex={-1} aria-hidden="true">
        <Card.ImageCap
          src={image}
          srcAlt={formatMessage(messages.coverAlt)}
          className="cardContainer-image"
        />
      </a>
      <Card.Section className="text-center card-content-section">
        <div className="title-container">
          <div className="program-card__badges">
            <span className={`program-card__badge program-card__badge--${enrollmentType}`}>
              {typeLabel(enrollmentType, formatMessage)}
            </span>
            <span className={`program-card__badge program-card__badge--status-${row.status || 'active'}`}>
              {statusLabel(row.status, formatMessage)}
            </span>
          </div>
          <h6 className="card-title fw-bold" title={program.name}>
            <a href={progress} className="program-card__title-link">{program.name}</a>
          </h6>
          <section className="title-subsection">
            <div className="title-messages">
              <p className="course-card-dates text-muted small m-0">
                <span className="course-card-dates__item">
                  {formatMessage(messages.progressLabel, { percent })}
                </span>
                <span className="course-card-dates__item">
                  {formatMessage(messages.coursesCount, { count: courseCount })}
                </span>
              </p>
            </div>
          </section>
        </div>
        <div className="cardContainer-buttons">
          <Button as="a" href={ctaHref} variant="primary" className="program-card__cta">
            {ctaLabel}
          </Button>
        </div>
      </Card.Section>
    </Card>
  );
};

const MyProgramsPage = () => {
  const { formatMessage } = useIntl();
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
  }, [lmsBase, formatMessage]);

  let content;
  if (rows === null) {
    content = (
      <div className="program-loading" role="status">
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
        buttonHref={`${lmsBase}/programs/`}
        skipApi
      />
    );
  } else if (!rows.length) {
    // Same empty UI component as My Courses.
    content = (
      <CustomNoCoursesView
        formatMessage={formatMessage}
        messages={{
          ...messages,
          exploreCoursesPrompt: { ...messages.exploreCoursesPrompt, defaultMessage: explorePrompt },
          exploreCoursesButton: { ...messages.exploreCoursesButton, defaultMessage: exploreLabel },
        }}
        buttonHref={`${lmsBase}/programs/`}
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
      <div className="course-list-container my-programs-page">
        <div className="course-list-heading-container">
          <h2 className="course-list-title">{pageTitle}</h2>
        </div>
        {content}
      </div>
    </>
  );
};

export default MyProgramsPage;
