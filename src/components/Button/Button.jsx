import './Button.scss';


const VARIANTS = new Set([
    'primary', 'secondary', 'success', 'danger',
    'warning', 'info', 'light', 'dark', 'link'
]);

const SIZES = {
    sm: 'btn-sm',
    lg: 'btn-lg',
};

const ROUNDNESS = {
    pill: 'rounded-pill',
    circle: 'rounded-circle',
    none: 'rounded-0',
};

const Button = ({
                    children,
                    variant = 'primary',
                    outline = false,
                    size = 'md',
                    state = null,
                    disabled = false,
                    fullWidth = false,
                    roundness = null,
                    iconClassName = '',
                    iconPosition = 'left',
                    type = 'button',
                    title = '',
                    className = '',
                    onClick,
                    ...rest
                }) => {

    const validVariant = VARIANTS.has(variant) ? variant : null;
    const variantClass = validVariant
        ? `btn-${outline ? 'outline-' : ''}${validVariant}`
        : '';

    const isLoading = state === 'loading';
    const isDisabled = Boolean(disabled) || isLoading;
    
    const classes = [
        'btn',
        variantClass,
        SIZES[size],
        ROUNDNESS[roundness],
        state === 'active' && 'active',
        fullWidth && 'w-100',
        isDisabled && 'disabled',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <button
            type={type}
            title={title}
            className={classes}
            disabled={isDisabled}
            onClick={typeof onClick === 'function' ? onClick : undefined}
            {...rest}
        >
            {isLoading && (
                <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                />
            )}

            {!isLoading && iconClassName && iconPosition === 'left' && (
                <i className={`${iconClassName} me-2`} />
            )}

            {children}

            {!isLoading && iconClassName && iconPosition === 'right' && (
                <i className={`${iconClassName} ms-2`} />
            )}
        </button>
    );
};

export default Button;