export function isThemeLayoutMobile(propertyName) {
    return (
        window
            .getComputedStyle(document.documentElement)
            .getPropertyValue(propertyName)
            .trim() === '1'
    );
}
