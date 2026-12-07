/* eslint-disable linebreak-style */
/* eslint-disable react/prop-types */
import { Dropdown } from '@openedx/paragon';
import React from 'react';
import { useIntl } from 'react-intl';
import FilterForm from '../../containers/CourseFilterControls/components/FilterForm';
import SortForm from '../../containers/CourseFilterControls/components/SortForm';
import { useFilters } from '../../data/context';
import messages from '../../containers/CourseFilterControls/messages';
import CustomMasqueradeBarContainer from '../../containers/MasqueradeBar/CustomMasqueradeBarContainer';
import './CustomCourseFilterControls.scss';

const CustomCourseFilterControls = ({
  hasCourses, filters, sortBy, setSortBy,
}) => {
  const { formatMessage } = useIntl();

  const { addFilter, removeFilter } = useFilters();

  const filterControls = {
    handleFilterChange: ({ target: { checked, value } }) => {
      const update = checked ? addFilter : removeFilter;
      update(value);
    },
  };
  const sortControls = {
    handleSortChange: ({ target: { value } }) => {
      setSortBy(value);
    },
  };
  return (
    <div id="course-filter-controls">
      {/* Masquerade Bar */}
      <CustomMasqueradeBarContainer />
      {/* Course Status and Sort Row */}
      <div className="filter-buttons-row">
        {/* Course Status Dropdown */}
        <Dropdown className="course-filter-dropdown">
          <Dropdown.Toggle
            id="dropdown-course-status"
            variant="outline-primary"
            disabled={!hasCourses}
            size="sm"
          >
            {formatMessage(messages.courseStatus)}
          </Dropdown.Toggle>

          {/* IMPORTANT: stopPropagation prevents dropdown from auto-closing when interacting with the form */}
          {/* align="right" opens the menu leftwards, so it stays clear of the docked AI assistant panel */}
          <Dropdown.Menu
            align="right"
            className="course-filter-menu course-filter-menu--status"
            onClick={(e) => e.stopPropagation()}
          >
            <FilterForm
              {...{
                filters,
                handleFilterChange: filterControls.handleFilterChange,
              }}
            />
          </Dropdown.Menu>
        </Dropdown>

        {/* Sort Dropdown */}
        <Dropdown className="course-filter-dropdown">
          <Dropdown.Toggle
            id="dropdown-sort"
            variant="outline-primary"
            disabled={!hasCourses}
            size="sm"
          >
            {formatMessage(messages.sort)}
          </Dropdown.Toggle>

          <Dropdown.Menu
            align="right"
            className="course-filter-menu course-filter-menu--sort"
            onClick={(e) => e.stopPropagation()}
          >
            <SortForm
              {...{
                sortBy,
                handleSortChange: sortControls.handleSortChange,
              }}
            />
          </Dropdown.Menu>
        </Dropdown>
      </div>
    </div>
  );
};

export default CustomCourseFilterControls;
