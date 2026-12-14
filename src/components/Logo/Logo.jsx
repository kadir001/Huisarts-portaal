import logoMarkSrc from '../../assets/huisartsportaal-logo.png';

export function Logo({
    name = 'Huisartsportaal',
    tagline,
    size = 44,
    color = '#183B3A',
    variant = 'full',
    className,
    style,
}) {
    const mark = (
        <img
            src={logoMarkSrc}
            width={size}
            height={size}
            alt=""
            aria-hidden="true"
            style={{ display: 'block', flex: 'none' }}
        />
    );

    if (variant === 'mark' || !name) return mark;

    return (
        <span
            className={className}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 12, color, ...style }}
        >
            {mark}
            <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
                <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-0.035em' }}>{name}</span>
                {tagline ? (
                    <span style={{ marginTop: 4, fontSize: 12, fontWeight: 400, letterSpacing: '0.01em', opacity: 0.72 }}>
                        {tagline}
                    </span>
                ) : null}
            </span>
        </span>
    );
}

export default Logo;
