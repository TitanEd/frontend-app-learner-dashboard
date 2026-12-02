/*
 * Site Program / Degree naming (control-hub program_management.terminology):
 *
 *   GET {LMS}/titaned/api/v1/programs/terminology/
 *   → { labels: { singular, plural, my, explore, … } }
 *
 * Learner MFEs use ``labels.my`` for the sidebar and My X page heading so admin
 * terminology (Degree, Pathway, …) applies on the student account too.
 */
import { useEffect, useState } from 'react';
import { getConfig } from '@edx/frontend-platform';
import { getAuthenticatedHttpClient } from '@edx/frontend-platform/auth';

const FALLBACK = {
  singular: 'Program',
  plural: 'Programs',
  my: 'My Programs',
  explore: 'Explore Programs',
};

let pending = null;

export const fetchProgramTerminology = () => {
  if (!pending) {
    pending = getAuthenticatedHttpClient()
      .get(`${getConfig().LMS_BASE_URL}/titaned/api/v1/programs/terminology/`)
      .then(({ data }) => ({ ...FALLBACK, ...(data?.labels || {}) }))
      .catch(() => { pending = null; return { ...FALLBACK }; });
  }
  return pending;
};

export const forgetProgramTerminology = () => { pending = null; };

export const useProgramTerminology = () => {
  const [labels, setLabels] = useState(FALLBACK);
  useEffect(() => {
    let mounted = true;
    fetchProgramTerminology().then((data) => { if (mounted) { setLabels(data); } });
    return () => { mounted = false; };
  }, []);
  return labels;
};
