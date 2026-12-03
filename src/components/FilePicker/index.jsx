import _ from 'lodash';
import classNames from 'classnames';
import PropTypes from 'prop-types';
import React from 'react';
import Button from '../Button';
import './styles.css';

const baseClass = 'filepicker-component';

const FilePicker = ({
  disabled = false,
  dts,
  filter,
  isHighlighted = false,
  label = 'Select',
  onRemove,
  onSelect,
  placeholder = 'No file selected',
}) => {
  const fileInputRef = React.useRef();
  const [fileName, setFileName] = React.useState('');
  const isFileSelected = !_.isEmpty(fileName);

  const onChange = (changeEvent) => {
    const file = _.first(_.get(changeEvent, 'target.files'));
    // a change event can fire with an empty FileList, e.g. when the file dialog is cancelled
    if (_.isNil(file)) {
      return;
    }
    setFileName(file.name);
    onSelect(file);
  };

  const onUploadBtnClick = () => {
    fileInputRef.current.click();
  };

  const removeFile = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setFileName('');
    onRemove?.();
  };

  return (
    <div
      data-testid="file-picker-wrapper"
      className={classNames(baseClass, isHighlighted && `${baseClass}-highlight`)}
    >
      <input
        data-testid="file-picker-form-control"
        className="aui-file-input"
        type="text"
        disabled
        placeholder={placeholder}
        readOnly="readonly"
        value={fileName}
        title={fileName}
      />
      <div className="input-group-btn">
        {isFileSelected ? (
          <Button
            data-testid="file-picker-remove-button"
            className="remove-file"
            aria-label="Remove file"
            onClick={removeFile}
            disabled={disabled}
          >
            ×
          </Button>
        ) : null}
        <Button
          data-testid="file-picker-input-button"
          variant="inverse"
          onClick={onUploadBtnClick}
          disabled={disabled || isFileSelected}
        >
          <span data-testid="file-picker-input-button-label">{label}</span>
        </Button>
        <input
          data-testid="file-picker-input-button-input"
          className="hidden-input"
          ref={fileInputRef}
          type="file"
          onChange={onChange}
          accept={filter}
          data-test-selector={dts}
        />
      </div>
    </div>
  );
};

FilePicker.propTypes = {
  /**
   * determines if the filePicker is disabled
   */
  disabled: PropTypes.bool,
  /**
   * data-test-selector of the filePicker
   */
  dts: PropTypes.string,
  /**
   * determines what file types the user can pick from the file input dialog box
   */
  filter: PropTypes.string,
  /**
   * determines if the filePicker is highlighted or not
   */
  isHighlighted: PropTypes.bool,
  /**
   * the label to be displayed
   */
  label: PropTypes.string,
  /**
   * function called when onRemove event is fired
   */
  onRemove: PropTypes.func,
  /**
   * function called when onSelect event is fired
   */
  onSelect: PropTypes.func.isRequired,
  /**
   * determines the placeholder when no date is selected
   */
  placeholder: PropTypes.string,
};

export default FilePicker;
