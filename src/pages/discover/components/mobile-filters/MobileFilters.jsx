import {useEffect} from 'react';
import Modal from '@/components/ui/modal/Modal';
import Button from '@/components/ui/button/Button';
import DiscoverSidebar from '../sidebar/DiscoverSidebar';
import './MobileFilters.css';

export default function MobileFilters({
    isOpen,
    onClose,
    category,
    onCategoryChange,
}) {
    useEffect(() => {
        if (!isOpen) return;

        const desktopQuery = window.matchMedia('(min-width: 769px)');

        const handleDesktopChange = (event) => {
            if (event.matches) onClose();
        };

        if (desktopQuery.matches) onClose();

        desktopQuery.addEventListener('change', handleDesktopChange);

        return () => {
            desktopQuery.removeEventListener('change', handleDesktopChange);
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
                />

                <Button fullWidth onClick={onClose}>
                    Sonuçları Göster
                </Button>
            </div>
        </Modal>
    );
}
