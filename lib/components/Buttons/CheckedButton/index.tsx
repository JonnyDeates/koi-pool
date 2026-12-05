import {HTMLAttributes} from 'react'
import styles from './styles.module.css'
import {Button, ButtonProps} from "../Button";
import checked from './assets/check.svg'
import unchecked from './assets/unchecked.svg'

export type CheckedButtonProps = {
  wrapperImgProps?: HTMLAttributes<HTMLDivElement>,
  imgProps?: HTMLAttributes<HTMLImageElement>,
} & ButtonProps

export function CheckedButton(checkedButtonProps: CheckedButtonProps ) {
  const {isActive, children, className = '',imgProps = {}, wrapperImgProps = {}, ...buttonProps} = checkedButtonProps

  const imageSelected = isActive ?  checked : unchecked;
  const altSelected = isActive ? 'Checked' :'Unchecked'

  const {className: imageWrapperClassName = ''} = wrapperImgProps;
  const {className: imgClassName = ''} = imgProps;

  // Without a label, render only the checkbox instead of a full-width button with an empty bar beside it.
  const hasLabel = children !== undefined && children !== null && children !== false && children !== '';
  const iconOnlyClassName = hasLabel ? '' : styles.IconOnly;

  return <Button isActive={isActive} {...buttonProps} className={`${styles.CheckButton} ${iconOnlyClassName} ${className}`}>
    <div {...wrapperImgProps} className={`${styles.Checkbox} ${imageWrapperClassName}`}>
      <img src={imageSelected} alt={altSelected} {...imgProps} className={`${styles.CheckboxImage} ${imgClassName}`}  />
    </div>

    {children}
  </Button>
}