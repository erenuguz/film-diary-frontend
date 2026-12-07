import {useEffect} from 'react';
import {isThemeLayoutMobile} from '@/styles/theme';
import Modal from '@/components/ui/modal/Modal';
import Button from '@/components/ui/button/Button';
import DiscoverSidebar from '../sidebar/DiscoverSidebar';
import './MobileFilters.css';

export default function MobileFilters({
    isOpen,
    onClose,
    category,
    onCategoryChange,
    query,
    onQueryChange,
}) {
    useEffect(() => {
        if (!isOpen) return;

        const handleDesktopChange = () => {
            if (!isThemeLayoutMobile('--discover-is-mobile')) onClose();
        };

        handleDesktopChange();

        window.addEventListener('resize', handleDesktopChange);

        return () => {
            window.removeEventListener('resize', handleDesktopChange);
        };
    }, [isOpen, onClose]);

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Arama ve Filtreler"
            variant="sheet"
        >
            <div className="discover-mobile-filters">
                <DiscoverSidebar
                    category={category}
                    onCategoryChange={onCategoryChange}
                    query={query}
                    onQueryChange={onQueryChange}
                />

                <Button fullWidth onClick={onClose}>
                    Sonuçları Göster
                </Button>
            </div>
        </Modal>
    );
}
