import {useId} from 'react';
import Input from '@/components/ui/input/Input';
import './YearFilter.css';

export default function YearFilter() {
    const fieldId = useId();

    return (
        <fieldset className="discover-year">
            <legend className="discover-year__title">Yapım Yılı</legend>

            <div className="discover-year__fields">
                <div className="discover-year__field">
                    <label
                        htmlFor={`${fieldId}-from`}
                        className="discover-year__label"
                    >
                        Başlangıç
                    </label>

                    <Input
                        id={`${fieldId}-from`}
                        name="year-from"
                        type="number"
                        min="1900"
                        max="2100"
                        step="1"
                        placeholder="Örn. 2000"
                    />
                </div>

                <div className="discover-year__field">
                    <label
                        htmlFor={`${fieldId}-to`}
                        className="discover-year__label"
                    >
                        Bitiş
                    </label>

                    <Input
                        id={`${fieldId}-to`}
                        name="year-to"
                        type="number"
                        min="1900"
                        max="2100"
                        step="1"
                        placeholder="Örn. 2026"
                    />
                </div>
            </div>
        </fieldset>
    );
}
