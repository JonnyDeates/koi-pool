import {HTMLAttributes, ReactNode, useEffect} from "react"
import {createPortal} from "react-dom";
import {CloseButton} from "../../Buttons/CloseButton"
import styles from './styles.module.css'

export type GenericModalBaseProps = {
    handleClose: () => void, isOpen: boolean, children: ReactNode,
    modalAttributes?: HTMLAttributes<HTMLDivElement>,
    modalWrapperAttributes?: HTMLAttributes<HTMLDivElement>,
}

export function GenericModalBase({
                                     handleClose,
                                     isOpen,
                                     children,
                                     modalAttributes = {},
                                     modalWrapperAttributes = {}
                                 }: GenericModalBaseProps) {


    // Lock page scrolling while open. This is done on <html> without shrinking <body>: setting
    // body max-height to 100vh exposed the white canvas below it when the page was scrolled.
    useEffect(() => {
        if (!isOpen) return;
        const root = document.documentElement;
        const previousOverflow = root.style.overflow;
        root.style.overflow = 'hidden';
        return () => {
            root.style.overflow = previousOverflow;
        };
    }, [isOpen]);

    if (!isOpen) {
        return <></>
    }

    const {className = ''} = modalAttributes
    const {className: modalWrapperClassName = ''} = modalWrapperAttributes


    return createPortal(<>
                    <div role='presentation' className={`${styles.ModalWrapper} ${modalWrapperClassName}`} onClick={handleClose}/>
                    <div {...modalAttributes} className={`${styles.ModalCard} ${className}`}>
                        <CloseButton onClick={handleClose}/>
                        {children}
                    </div>
                </> as ReactNode, document.body)

}