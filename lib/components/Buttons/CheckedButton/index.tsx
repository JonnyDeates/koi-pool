import {HTMLAttributes, SVGAttributes} from 'react'
import styles from './styles.module.css'
import {Button, ButtonProps} from "../Button";

export type CheckedButtonProps = {
  wrapperImgProps?: HTMLAttributes<HTMLDivElement>,
  /** attributes for the tick / circle icon (an inline SVG drawn in the text colour) */
  imgProps?: SVGAttributes<SVGSVGElement>,
} & ButtonProps

const CHECKED_PATH = 'M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z'
const UNCHECKED_PATH = 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8'

/**
 * A button with a checkbox (tick when active, circle when not). The icon is drawn in the theme's
 * text colour (--koi-text), so it follows light and dark themes; without a label it's just the box.
 */
export function CheckedButton(checkedButtonProps: CheckedButtonProps ) {
  const {isActive, children, className = '',imgProps = {}, wrapperImgProps = {}, ...buttonProps} = checkedButtonProps

  const altSelected = isActive ? 'Checked' :'Unchecked'

  const {className: imageWrapperClassName = ''} = wrapperImgProps;
  const {className: imgClassName = ''} = imgProps;

  // Without a label, render only the checkbox instead of a full-width button with an empty bar beside it.
  const hasLabel = children !== undefined && children !== null && children !== false && children !== '';
  const iconOnlyClassName = hasLabel ? '' : styles.IconOnly;

  return <Button isActive={isActive} {...buttonProps} className={`${styles.CheckButton} ${isActive ? styles.Checked : ''} ${iconOnlyClassName} ${className}`}>
    <div {...wrapperImgProps} className={`${styles.Checkbox} ${isActive ? styles.CheckboxChecked : ''} ${imageWrapperClassName}`}>
      <svg viewBox="0 0 24 24" role="img" aria-label={altSelected} {...imgProps} className={`${styles.CheckboxImage} ${imgClassName}`}>
        <path d={isActive ? CHECKED_PATH : UNCHECKED_PATH} fill="currentColor" />
      </svg>
    </div>

    {children}
  </Button>
}
