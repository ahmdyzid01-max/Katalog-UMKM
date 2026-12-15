
import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';

import type {
    Merchant,
    MerchantFormValues,
} from '../types/merchants';

import MerchantCard from './MerchantCard';

interface MerchantFormProps {
    onSubmitMerchant: (merchant: Omit<Merchant, 'id'>) => void;
}

type FormErrors = Partial<
    Record<keyof MerchantFormValues, string>
>;

const initialFormValues: MerchantFormValues = {
    name: '',
    city: '',
    tier: 'reguler',
    min_order: '',
    promo_text: '',
    agree: false,
};

function MerchantForm({ onSubmitMerchant }: MerchantFormProps) {
    const [formValues, setFormValues] =
        useState<MerchantFormValues>(initialFormValues);

    const [errors, setErrors] = useState<FormErrors>({});

    // Satu handler untuk seluruh input
    const handleChange = (
        event: ChangeEvent<
            HTMLInputElement |
            HTMLTextAreaElement |
            HTMLSelectElement
        >
    ) => {
        const { name, type } = event.target;

        const value =
            type === 'checkbox' &&
                event.target instanceof HTMLInputElement
                ? event.target.checked
                : event.target.value;

        setFormValues((prev) => ({
            ...prev,
            [name]: value,
        } as MerchantFormValues));

        // Hapus error ketika pengguna memperbaiki field
        setErrors((prev) => ({
            ...prev,
            [name]: '',
        }));
    };

    // Proses submit dan validasi
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const newErrors: FormErrors = {};

        if (!formValues.name.trim()) {
            newErrors.name = 'Nama toko wajib diisi.';
        }

        if (!formValues.city.trim()) {
            newErrors.city = 'Kota wajib diisi.';
        }

        const minOrder = formValues.min_order.trim();
        const parsedMinOrder = Number(minOrder);

        if (
            minOrder === '' ||
            !Number.isFinite(parsedMinOrder) ||
            parsedMinOrder < 0
        ) {
            newErrors.min_order = 'Minimal order harus berupa angka >= 0.';
        }

        if (!formValues.agree) {
            newErrors.agree = 'Kamu harus menyetujui syarat kemitraan.';
        }

        setErrors(newErrors);

        // Hentikan submit jika terdapat error
        if (Object.keys(newErrors).length > 0) {
            return;
        }

        const newMerchant: Omit<Merchant, 'id'> = {
            name: formValues.name.trim(),
            city: formValues.city.trim(),
            tier: formValues.tier,
            min_order: parsedMinOrder,
            rating: 0,
            is_open: true,
            ...(formValues.promo_text.trim()
                ? { promo_text: formValues.promo_text.trim() }
                : {}),
        };

        onSubmitMerchant(newMerchant);

        // Reset seluruh form
        setFormValues(initialFormValues);
        setErrors({});
    };

    // Data sementara untuk live preview
    const previewMerchant: Merchant = {
        id: 0,
        name: formValues.name.trim() || '(belum diisi)',
        city: formValues.city.trim() || '(belum diisi)',
        tier: formValues.tier,
        min_order:
            formValues.min_order.trim() !== '' &&
                Number.isFinite(Number(formValues.min_order)) &&
                Number(formValues.min_order) >= 0
                ? Number(formValues.min_order)
                : 0,
        rating: 0,
        is_open: true,
        ...(formValues.promo_text.trim()
            ? { promo_text: formValues.promo_text.trim() }
            : {}),
    };

    return (
        <section className="registration-section">
            <div className="form-container">
                <div className="form-heading">
                    <span className="section-label">JOIN OUR PLATFORM</span>
                    <h2>Daftarkan Mitra UMKM</h2>
                    <p>
                        Bergabunglah bersama kami dan kembangkan bisnis
                        UMKM kamu melalui platform digital.
                    </p>
                </div>

                <div className="form-preview-layout">
                    <form onSubmit={handleSubmit} noValidate>

                        <div className="form-group">
                            <label htmlFor="name">Nama Toko</label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                placeholder="Contoh: Kedai Kopi Nusantara"
                                value={formValues.name}
                                onChange={handleChange}
                                className={errors.name ? 'input-invalid' : ''}
                            />
                            {errors.name && (
                                <p className="form-error">{errors.name}</p>
                            )}
                        </div>

                        <div className="form-group">
                            <label htmlFor="city">Kota</label>
                            <input
                                id="city"
                                name="city"
                                type="text"
                                placeholder="Contoh: Yogyakarta"
                                value={formValues.city}
                                onChange={handleChange}
                                className={errors.city ? 'input-invalid' : ''}
                            />
                            {errors.city && (
                                <p className="form-error">{errors.city}</p>
                            )}
                        </div>

                        <div className="form-group">
                            <label htmlFor="tier">Kategori Mitra</label>
                            <select
                                id="tier"
                                name="tier"
                                value={formValues.tier}
                                onChange={handleChange}
                            >
                                <option value="reguler">Reguler</option>
                                <option value="unggulan">Unggulan</option>
                                <option value="verified">Verified</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="min_order">
                                Minimal Order (Rp)
                            </label>
                            <input
                                id="min_order"
                                name="min_order"
                                type="number"
                                min="0"
                                placeholder="Contoh: 15000"
                                value={formValues.min_order}
                                onChange={handleChange}
                                className={
                                    errors.min_order ? 'input-invalid' : ''
                                }
                            />
                            {errors.min_order && (
                                <p className="form-error">
                                    {errors.min_order}
                                </p>
                            )}
                        </div>

                        <div className="form-group">
                            <label htmlFor="promo_text">
                                Informasi Promo (Opsional)
                            </label>
                            <textarea
                                id="promo_text"
                                name="promo_text"
                                placeholder="Contoh: Diskon 10% untuk pelanggan baru"
                                value={formValues.promo_text}
                                onChange={handleChange}
                                rows={3}
                            />
                        </div>

                        <div className="form-group checkbox-group">
                            <label htmlFor="agree">
                                <input
                                    id="agree"
                                    name="agree"
                                    type="checkbox"
                                    checked={formValues.agree}
                                    onChange={handleChange}
                                    className={errors.agree ? 'input-invalid' : ''}
                                />
                                Saya menyetujui syarat kemitraan
                            </label>

                            {errors.agree && (
                                <p className="form-error">{errors.agree}</p>
                            )}
                        </div>

                        <button type="submit" className="submit-button">
                            Daftarkan Mitra
                        </button>
                    </form>

                    <div className="preview-container">
                        <h3>Live Preview</h3>
                        <p className="preview-description">
                            Pratinjau kartu mitra akan berubah secara langsung
                            mengikuti data yang kamu masukkan.
                        </p>

                        <MerchantCard merchant={previewMerchant} />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default MerchantForm;
