import Button from '@/components/ui/button/Button';
import {useModerationAccess} from '@/features/comments/hooks/useModerationAccess';
import profileSections from '@/components/layout/header/data/profileSections';
import './ProfileMenu.css';

function closeProfileMenu(event) {
    event.currentTarget.closest('[popover]')?.hidePopover();
}

export default function ProfileMenu() {
    const canModerate = useModerationAccess();
    const sections = canModerate
        ? [...profileSections, {title: 'Yönetim', items: [{label: 'Yorum bildirimleri', href: '/moderasyon'}]}]
        : profileSections;
    return (
        <>
            {sections.map(({title, items}) => (
                <div key={title} className="profile-popover__group">
                    <h3 className="profile-popover__group-title">{title}</h3>

                    <ul className="profile-popover__items">
                        {items.map(({label, href}) => (
                            <li key={label}>
                                <Button
                                    variant="ghost"
                                    size="small"
                                    className="profile-popover__item"
                                    href={href}
                                    disabled={!href}
                                    onClick={href ? closeProfileMenu : undefined}
                                    fullWidth
                                >
                                    {label}
                                </Button>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </>
    );
}
