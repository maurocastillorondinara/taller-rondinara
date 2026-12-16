import Icon from './Icon';
import './Button.css';

/**
 * Botón o enlace con estilo de botón.
 * variant: primary (rojo) · whatsapp · ghost (borde claro, sobre fondo oscuro) · dark
 * Con `href` se renderiza como <a>; los enlaces externos abren en otra pestaña.
 */
const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    href,
    icon,
    onClick,
    type = 'button',
    className = '',
    ...rest
}) => {
    const classes = `button button--${variant} button--${size} ${className}`.trim();
    const content = (
        <>
            {icon && <Icon name={icon} size={size === 'lg' ? 22 : 18} />}
            <span>{children}</span>
        </>
    );

    if (href) {
        const external = /^https?:/.test(href);
        return (
            <a
                href={href}
                className={classes}
                onClick={onClick}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                {...rest}
            >
                {content}
            </a>
        );
    }

    return (
        <button type={type} className={classes} onClick={onClick} {...rest}>
            {content}
        </button>
    );
};

export default Button;
