import Button from '@/components/ui/button/Button';
import profileSections from '@/components/layout/header/data/profileSections';
import './ProfileMenu.css';

export default function ProfileMenu() {
    return (
        <>
            {profileSections.map(({title, items}) => (
                <div key={title} className="profile-popover__group">
                    <h3 className="profile-popover__group-title">{title}</h3>

                    <ul className="profile-popover__items">
                        {items.map((label) => (
                            <li key={label}>
                                <Button
                                    variant="ghost"
                                    size="small"
                                    className="profile-popover__item"
                                    disabled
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
