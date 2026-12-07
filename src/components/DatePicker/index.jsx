import _ from 'lodash';
import React from 'react';
import PropTypes from 'prop-types';
import ReactDatePicker from 'react-datepicker';
import cc from 'classnames';
import moment from 'moment';
import { transform } from './transformFormat';
import 'react-datepicker/dist/react-datepicker.css';
import './styles.css';

const momentToDate = (date) => (!date || date instanceof Date ? date : date.toDate());

const DatePicker = ({
  disableInlineEditing = false,
  disableMomentFormat = false,
  dateFormat,
  dts,
  onChange,
  selected,
  startDate,
  endDate,
  minDate,
  maxDate,
  className,
  ...rest
}) => {
  const datePickerProps = disableInlineEditing
    ? {
        onChangeRaw: (event, ...args) => {
          event?.preventDefault();
          rest.onChangeRaw?.(event, ...args);
        },
      }
    : {};

  const _dateFormat = React.useMemo(
    () => (disableMomentFormat ? dateFormat : transform(dateFormat)),
    [dateFormat, disableMomentFormat]
  );

  const isDate = selected instanceof Date;
  const handleChange = React.useCallback(
    (newDate, event) => {
      const convertDate = (date) => (isDate || !date ? date : moment(date));
      onChange?.(_.isArray(newDate) ? _.map(newDate, convertDate) : convertDate(newDate), event);
    },
    [isDate, onChange]
  );

  return (
    <div data-testid="date-picker-wrapper" className="aui--date-picker" data-test-selector={dts}>
      <ReactDatePicker
        {...rest}
        {...datePickerProps}
        className={cc('aui-input', className)}
        dateFormat={_dateFormat}
        onChange={handleChange}
        selected={momentToDate(selected)}
        startDate={momentToDate(startDate)}
        endDate={momentToDate(endDate)}
        minDate={momentToDate(minDate)}
        maxDate={momentToDate(maxDate)}
      />
    </div>
  );
};

DatePicker.propTypes = {
  disableInlineEditing: PropTypes.bool,
  /**
   * "dateFormat" prop is using momentjs format tokens.
   * set this prop to "true" to enable unicode tokens.
   * read more https://git.io/fxCyr
   */
  disableMomentFormat: PropTypes.bool,
  dateFormat: PropTypes.string,
  dts: PropTypes.string,
  /**
   * Called when the date changes.
   * @param {object|array|null} date - a moment, or a `Date` when `selected` is a `Date`; an array of them with `selectsRange` or `selectsMultiple`
   * @param {object} [event] - the change, click or keyboard event from react-datepicker; `undefined` for time selection and when `adjustDateOnChange` changes the date during calendar navigation
   */
  onChange: PropTypes.func.isRequired,
  /**
   * Called with react-datepicker's raw input change or calendar selection.
   * @param {object} [event] - the input or calendar event; already default-prevented when `disableInlineEditing`, and `undefined` when `adjustDateOnChange` changes the date during calendar navigation
   * @param {object} [selectionMeta] - `{ date, formattedDate }` for a calendar selection; `date` is always a `Date`
   */
  onChangeRaw: PropTypes.func,
  selected: PropTypes.object,
  startDate: PropTypes.object,
  endDate: PropTypes.object,
  minDate: PropTypes.object,
  maxDate: PropTypes.object,
  className: PropTypes.string,
};

export default DatePicker;
