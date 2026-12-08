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
  onChange,
  onClick,
  onRemove,
  onSelect,
  placeholder = 'No file selected',
  value,
}) => {
  const fileInputRef = React.useRef();
  const selectLabelRef = React.useRef();
  const focusSelectOnRemoveRef = React.useRef(false);
  const [selectedFileName, setSelectedFileName] = React.useState('');
  const isControlled = !_.isNil(value);
  const fileName = isControlled ? value : selectedFileName;
  const isFileSelected = !_.isEmpty(fileName);

  const selectFile = (changeEvent) => {
    const file = _.first(changeEvent.target.files);
    if (isFileSelected || _.isNil(file)) {
      return;
    }
    if (isControlled) {
      fileInputRef.current.value = '';
    } else {
      setSelectedFileName(file.name);
    }
    onSelect(file);
    onChange?.(file.name);
  };

  const onUploadBtnClick = () => {
    fileInputRef.current.click();
  };

  const removeFile = (event) => {
    focusSelectOnRemoveRef.current = event.currentTarget === document.activeElement;
    fileInputRef.current.value = '';
    setSelectedFileName('');
    onChange?.('');
    onRemove?.();
  };

  React.useLayoutEffect(() => {
    if (isFileSelected || !focusSelectOnRemoveRef.current) return;
    focusSelectOnRemoveRef.current = false;
    if (document.activeElement === document.body) {
      selectLabelRef.current.closest('button').focus();
    }
  }, [isFileSelected]);

  return (
    <div data-testid="file-picker-wrapper" className={classNames(baseClass, isHighlighted && `${baseClass}-highlight`)}>
      {isFileSelected && _.isFunction(onClick) ? (
        <button
          data-testid="file-picker-form-control"
          className="aui-file-input aui-clickable"
          type="button"
          title={fileName}
          onClick={onClick}
        >
          {fileName}
        </button>
      ) : (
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
      )}
      <div className="input-group-btn">
        {isFileSelected ? (
          <Button
            data-testid="file-picker-remove-button"
            className="remove-file"
            aria-label={`Remove ${fileName}`}
            onClick={removeFile}
            onBlur={() => {
              focusSelectOnRemoveRef.current = false;
            }}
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
          <span data-testid="file-picker-input-button-label" ref={selectLabelRef}>
            {label}
          </span>
        </Button>
        <input
          data-testid="file-picker-input-button-input"
          className="hidden-input"
          ref={fileInputRef}
          type="file"
          onChange={selectFile}
          accept={filter}
          disabled={disabled}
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
   * function called with the file name when a file is selected, and with an empty string when it is removed
   */
  onChange: PropTypes.func,
  /**
   * function called when the file name is clicked; the file name is clickable only while one is shown
   */
  onClick: PropTypes.func,
  /**
   * function called when onRemove event is fired
   */
  onRemove: PropTypes.func,
  /**
   * function called when onSelect event is fired
   */
  onSelect: PropTypes.func.isRequired,
  /**
   * determines the placeholder when no file is selected
   */
  placeholder: PropTypes.string,
  /**
   * the file name to show; set it to control the file name, or leave it unset to show the selected file's name
   */
  value: PropTypes.string,
};

export default FilePicker;
