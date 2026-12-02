/* eslint-disable react/prop-types */
import { Button, Spinner } from '@openedx/paragon';
import { Search } from '@openedx/paragon/icons';
import React, { useState, useEffect } from 'react';
import { getAuthenticatedHttpClient } from '@edx/frontend-platform/auth';
import { getConfig } from '@edx/frontend-platform';
import customMessages from '../../../customMessages';

const CustomNoCoursesView = (props) => {
  const {
    formatMessage, messages, buttonHref, skipApi = false,
  } = props;
  const [apiData, setApiData] = useState(null);
  const [loading, setLoading] = useState(!skipApi);

  useEffect(() => {
    if (skipApi) {
      setLoading(false);
      return undefined;
    }
    const fetchEmptyDashboardData = async () => {
      try {
        setLoading(true);
        const baseUrl = `${getConfig().LMS_BASE_URL}/titaned/api/v1/empty-dashboard/`;
        const client = getAuthenticatedHttpClient();
        const response = await client.get(baseUrl);

        if (response.status === 200 && response.data) {
          setApiData(response.data);
        }
        // If API fails, apiData remains null and we'll use default messages
      } catch {
        // Silently fail and use default messages
        // API failure is handled by apiData being null
      } finally {
        setLoading(false);
      }
    };

    fetchEmptyDashboardData();
    return undefined;
  }, [skipApi]);

  if (loading) {
    return (
      <div className="text-center d-flex justify-content-center align-items-center" style={{ minHeight: '200px' }}>
        <Spinner
          animation="border"
          screenReaderText={formatMessage(customMessages.loadingEmptyDashboard)}
        />
      </div>
    );
  }

  const heading = (!skipApi && apiData?.heading) || formatMessage(messages.lookingForChallengePrompt);
  const subheading = (!skipApi && apiData?.subheading) || formatMessage(messages.exploreCoursesPrompt);

  const defaultButtonText = formatMessage(messages.exploreCoursesButton);
  const buttonText = skipApi || apiData === null
    ? defaultButtonText
    : (apiData?.button_text || null);
  const buttonUrl = (!skipApi && apiData?.button_url) || buttonHref;

  const showButton = skipApi || apiData === null || (buttonText && buttonText.trim() !== '');

  return (
    <div className="text-center">
      <h1>
        {heading}
      </h1>
      <p className="mb-4.5 mt-4.5">
        {subheading}
      </p>
      {showButton && (
        <Button
          variant="brand"
          as="a"
          href={buttonUrl}
          iconBefore={Search}
        >
          {buttonText}
        </Button>
      )}
    </div>
  );
};

export default CustomNoCoursesView;
