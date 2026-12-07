import {useState, type HTMLAttributes, type KeyboardEvent, type FormEvent, useRef, useEffect, type CSSProperties} from "react";
import styles from "./styles.module.css";
import {Option, OptionProps} from "./Option";
import {createPortal} from "react-dom";

const handleSubmitEnter = (event: KeyboardEvent, callback: (event: FormEvent<HTMLFormElement>) => void) => {
    if (event.key === "Enter") {
        event.preventDefault();
        callback(event as KeyboardEvent<HTMLFormElement>);
    }
};
export interface SelectProps<T> extends Omit<HTMLAttributes<HTMLDivElement>, 'onClick'> {
    options: Record<string, T> | T[],
    selectedOption: T,
    onClick: (value: T) => void,
    containerAttributes?: HTMLAttributes<HTMLDivElement>,
    backdropAttributes?: HTMLAttributes<HTMLDivElement>,
    selectedOptionAttributes?: HTMLAttributes<HTMLDivElement>,
    optionAttributes?: Partial<OptionProps<T>>
}

export function Select<T extends string | number | symbol, >(
    {
        options, selectedOption, onClick,
        selectedOptionAttributes = {},
        optionAttributes = {},
        backdropAttributes = {},
        containerAttributes = {},
        ...selectAttributes

    }: SelectProps<T>) {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [startClosingAnimation, setStartClosingAnimation] = useState<boolean>(false);
    // Viewport (position: fixed) coordinates, so the dropdown never grows the page height.
    const [position, setPosition] = useState<CSSProperties | null>(null);
    const ref = useRef<HTMLDivElement>(null)
    const dropdownRef = useRef<HTMLDivElement>(null)
    const handleOpenSelect = () => {
        if (isOpen) {
            setStartClosingAnimation(true);
            setTimeout(() => {
                setIsOpen(false);
            }, 300);
        } else {
            if (!ref.current) {
                return;
            }
            // Measure the trigger here rather than during render. Open below it, or above when there's
            // more room there, and cap the height to the available space (the list scrolls instead).
            const rect = ref.current.getBoundingClientRect();
            const gap = 8;
            const spaceBelow = window.innerHeight - rect.bottom - gap;
            const spaceAbove = rect.top - gap;
            const openUpwards = spaceBelow < 240 && spaceAbove > spaceBelow;
            setPosition(openUpwards
                ? {left: rect.left, top: 'auto', bottom: window.innerHeight - rect.top, maxHeight: spaceAbove, transformOrigin: 'bottom'}
                : {left: rect.left, top: rect.bottom, bottom: 'auto', maxHeight: spaceBelow, transformOrigin: 'top'});
            setIsOpen(true);
            setStartClosingAnimation(false);
        }
    };

    // A fixed dropdown would detach from its trigger if the page moved, so close it on scroll/resize.
    useEffect(() => {
        if (!isOpen) return;
        const close = (event: Event) => {
            if (event.type === 'scroll' && event.target instanceof Node && dropdownRef.current?.contains(event.target)) return;
            setIsOpen(false);
        };
        window.addEventListener('scroll', close, true);
        window.addEventListener('resize', close);
        return () => {
            window.removeEventListener('scroll', close, true);
            window.removeEventListener('resize', close);
        };
    }, [isOpen]);

    const opacity = startClosingAnimation ? 0 : 1;
    const transform = startClosingAnimation ? 'scale(0.9,0.3)' : 'none';
    const {className = '', style = {}, ...selectAttributesWithoutClassName} = selectAttributes;
    const {className: containerClassName = '', ...containerWithoutClassNameAttributes} = containerAttributes;
    const {className: selectedOptionClassName = '', role: selectedOptionRole = 'button', ...selectedOptionAttributesWithoutClassName} = selectedOptionAttributes;
    const {className: backdropClassName= '', role: backdropRole = 'presentation', ...backdropAttributesWithoutClassName} = backdropAttributes;

    return <div className={`${styles.SelectContainer} ${containerClassName}`}
                {...containerWithoutClassNameAttributes}
    >
        <div className={`${styles.SelectedOption} ${selectedOptionClassName}`} ref={ref}
             onClick={handleOpenSelect} role={selectedOptionRole} tabIndex={0}
             onKeyDown={(event) => {
                 handleSubmitEnter(event, handleOpenSelect);
             }} {...selectedOptionAttributesWithoutClassName}>
            {selectedOption.toString()}
        </div>
        {isOpen && position ? createPortal(<>
                <div className={`${styles.Backdrop} ${backdropClassName}`}
                     onClick={handleOpenSelect}
                     role={backdropRole}
                     {...backdropAttributesWithoutClassName}/>
                <div className={`${styles.Select} ${className}`} ref={dropdownRef} role="listbox"
                     style={{
                         opacity,
                         transform,
                         ...style,
                         ...position
                }}
                     {...selectAttributesWithoutClassName}>
                    {
                        Array.isArray(options)
                            ? options.map((option) =>
                                <Option key={`Option-${option.toString()}`} value={option} onClick={onClick}
                                        isActive={option === selectedOption} {...optionAttributes}>
                                    {option.toString()}
                                </Option>)
                            : Object.keys(options).map((option) =>
                                <Option key={`Option-${option}`} value={options[option]} onClick={onClick}
                                        isActive={option === selectedOption} {...optionAttributes}>
                                    {option}
                                </Option>)
                    }
                </div>
            </>, document.body)
            : <></>
        }
    </div>;
}

export default Select;