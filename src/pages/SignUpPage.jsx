import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';

// --- DOĞRULAMA KURALLARI (REGEX) ---
// En az 8 karakter, en az 1 küçük harf, 1 büyük harf, 1 rakam, 1 özel karakter
const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

// Geçerli e-posta formatı
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Türkiye telefon numarası (05XXXXXXXXX, +905XXXXXXXXX, 905XXXXXXXXX veya 5XXXXXXXXX)
const TR_PHONE_REGEX = /^(\+90|90|0)?5\d{9}$/;

// Vergi No formatı: TXXXXVXXXXXX (X = herhangi bir rakam)
const TAX_NO_REGEX = /^T\d{4}V\d{6}$/;

// Basit TR IBAN formatı: TR + 24 rakam (toplam 26 karakter, boşluksuz kontrol edilir)
const IBAN_REGEX = /^TR\d{24}$/;

// API geçici olarak 503 döndürdüğünde formun çalışmaya devam etmesi için yedek rol listesi
const MOCK_ROLES = [
  { id: 1, name: 'Yönetici', code: 'admin' },
  { id: 2, name: 'Mağaza', code: 'store' },
  { id: 3, name: 'Müşteri', code: 'customer' },
];

const SignUpPage = () => {
  const navigate = useNavigate();

  // Rol listesi, yüklenme durumu ve genel form gönderim hatası için state'ler
  const [roles, setRoles] = useState([]);
  const [loadingRoles, setLoadingRoles] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // react-hook-form kurulumu
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      role_id: '',
      store: {
        name: '',
        phone: '',
        tax_no: '',
        bank_account: '',
      },
    },
  });

  // Şifre eşleşmesi ve seçili rolü anlık izlemek için watch kullanıyoruz
  const passwordValue = watch('password');
  const selectedRoleId = watch('role_id');

  // Seçili rolün "store" olup olmadığını kontrol et
  const selectedRole = roles.find(
    (role) => String(role.id) === String(selectedRoleId)
  );
  const isStoreSelected =
    String(selectedRole?.code || selectedRole?.name || '').toLowerCase() ===
    'store';

  // Sayfa ilk açıldığında /roles endpoint'inden rolleri çek
  useEffect(() => {
    let isMounted = true;

    const applyRoles = (roleList) => {
      setRoles(roleList);
      // Varsayılan olarak "Customer" rolünü seç
      const customerRole = roleList.find(
        (role) =>
          String(role.code || role.name || '').toLowerCase() === 'customer'
      );
      if (customerRole) {
        setValue('role_id', String(customerRole.id));
      } else if (roleList[0]) {
        setValue('role_id', String(roleList[0].id));
      }
    };

    const fetchRoles = async () => {
      try {
        setLoadingRoles(true);
        const { data } = await axiosInstance.get('/roles');
        const roleList = Array.isArray(data) ? data : [];
        if (!isMounted) return;
        applyRoles(roleList.length > 0 ? roleList : MOCK_ROLES);
      } catch (err) {
        if (!isMounted) return;
        // Backend 503 veya ağ hatası verirse geçici mock listeyi kullan
        console.warn('Roller API üzerinden alınamadı, MOCK_ROLES kullanılıyor.');
        applyRoles(MOCK_ROLES);
      } finally {
        if (isMounted) setLoadingRoles(false);
      }
    };

    fetchRoles();
    return () => {
      isMounted = false;
    };
  }, [setValue]);

  // Form geçerli olduğunda çalışacak gönderim (submit) fonksiyonu
  const onSubmit = async (formData) => {
    setSubmitError('');
    setIsSubmitting(true);

    // 1) Customer ve Admin için temel payload formatı (fazla alan eklenmez)
    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      password: formData.password,
      role_id: Number(formData.role_id),
    };

    // 2) Eğer Store rolü seçildiyse payload içine store objesini ekle
    if (isStoreSelected) {
      payload.store = {
        name: formData.store.name.trim(),
        phone: formData.store.phone.trim(),
        tax_no: formData.store.tax_no.trim().toUpperCase(),
        bank_account: formData.store.bank_account
          .replace(/\s+/g, '')
          .toUpperCase(),
      };
    }

    try {
      await axiosInstance.post('/signup', payload);

      // Başarılıysa önceki sayfaya dön ve uyarı mesajını state ile taşı
      navigate(-1, {
        state: {
          signupWarning:
            'You need to click link in email to activate your account!',
        },
      });
    } catch (err) {
      // Hata olursa form sayfasında kal ve kullanıcıyı bilgilendir
      const message =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        'Registration failed. Please check your details and try again.';
      setSubmitError(message);
      setIsSubmitting(false);
    }
  };

  return (
    <section className="w-full bg-[#FAFAFA] py-12 px-4 text-[#252B42]">
      <div className="max-w-lg mx-auto bg-white p-8 rounded border border-[#E6E6E6]">
        <h1 className="text-2xl font-bold mb-6 text-center">Sign Up</h1>

        {/* Backend'den dönen genel hata mesajı */}
        {submitError && (
          <div className="mb-4 p-3 rounded bg-red-50 border border-red-200 text-sm text-red-700">
            {submitError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-bold mb-1">
              Name
            </label>
            <input
              id="name"
              type="text"
              className="w-full h-11 px-3 border border-[#DDDDDD] rounded text-sm"
              {...register('name', {
                required: 'Name is required',
                minLength: {
                  value: 3,
                  message: 'Name must be at least 3 characters',
                },
              })}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-bold mb-1">
              Email
            </label>
            <input
              id="email"
              type="email"
              className="w-full h-11 px-3 border border-[#DDDDDD] rounded text-sm"
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: EMAIL_REGEX,
                  message: 'Please enter a valid email address',
                },
              })}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-bold mb-1">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="w-full h-11 px-3 border border-[#DDDDDD] rounded text-sm"
              {...register('password', {
                required: 'Password is required',
                pattern: {
                  value: PASSWORD_REGEX,
                  message:
                    'Password must be at least 8 characters and include lowercase, uppercase, number, and special character',
                },
              })}
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-600">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password (sadece doğrulama için, payload'a eklenmez) */}
          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-bold mb-1"
            >
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              className="w-full h-11 px-3 border border-[#DDDDDD] rounded text-sm"
              {...register('confirmPassword', {
                required: 'Please confirm your password',
                validate: (value) =>
                  value === passwordValue || 'Passwords do not match',
              })}
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-xs text-red-600">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Role Selection */}
          <div>
            <label htmlFor="role_id" className="block text-sm font-bold mb-1">
              Role
            </label>
            <select
              id="role_id"
              disabled={loadingRoles}
              className="w-full h-11 px-3 border border-[#DDDDDD] rounded text-sm bg-white"
              {...register('role_id', {
                required: 'Role is required',
              })}
            >
              {loadingRoles && <option value="">Loading roles...</option>}
              {!loadingRoles &&
                roles.map((role) => (
                  <option key={role.id} value={String(role.id)}>
                    {role.name}
                  </option>
                ))}
            </select>
            {errors.role_id && (
              <p className="mt-1 text-xs text-red-600">
                {errors.role_id.message}
              </p>
            )}
          </div>

          {/* Sadece Store rolü seçildiğinde görünen ek alanlar */}
          {isStoreSelected && (
            <div className="space-y-4 pt-4 border-t border-[#E6E6E6]">
              <h2 className="text-base font-bold">Store Information</h2>

              {/* Store Name */}
              <div>
                <label
                  htmlFor="storeName"
                  className="block text-sm font-bold mb-1"
                >
                  Store Name
                </label>
                <input
                  id="storeName"
                  type="text"
                  className="w-full h-11 px-3 border border-[#DDDDDD] rounded text-sm"
                  {...register('store.name', {
                    required: 'Store name is required',
                    minLength: {
                      value: 3,
                      message: 'Store name must be at least 3 characters',
                    },
                  })}
                />
                {errors.store?.name && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.store.name.message}
                  </p>
                )}
              </div>

              {/* Store Phone */}
              <div>
                <label
                  htmlFor="storePhone"
                  className="block text-sm font-bold mb-1"
                >
                  Store Phone
                </label>
                <input
                  id="storePhone"
                  type="tel"
                  placeholder="05XXXXXXXXX"
                  className="w-full h-11 px-3 border border-[#DDDDDD] rounded text-sm"
                  {...register('store.phone', {
                    required: 'Store phone is required',
                    pattern: {
                      value: TR_PHONE_REGEX,
                      message:
                        'Please enter a valid Türkiye phone number (e.g. 05XXXXXXXXX)',
                    },
                  })}
                />
                {errors.store?.phone && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.store.phone.message}
                  </p>
                )}
              </div>

              {/* Store Tax ID */}
              <div>
                <label
                  htmlFor="storeTaxNo"
                  className="block text-sm font-bold mb-1"
                >
                  Store Tax ID
                </label>
                <input
                  id="storeTaxNo"
                  type="text"
                  placeholder="T1234V123456"
                  className="w-full h-11 px-3 border border-[#DDDDDD] rounded text-sm"
                  {...register('store.tax_no', {
                    required: 'Store tax ID is required',
                    pattern: {
                      value: TAX_NO_REGEX,
                      message: 'Tax ID must match the pattern TXXXXVXXXXXX',
                    },
                  })}
                />
                {errors.store?.tax_no && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.store.tax_no.message}
                  </p>
                )}
              </div>

              {/* Store Bank Account (IBAN) */}
              <div>
                <label
                  htmlFor="storeBankAccount"
                  className="block text-sm font-bold mb-1"
                >
                  Store Bank Account (IBAN)
                </label>
                <input
                  id="storeBankAccount"
                  type="text"
                  placeholder="TR000000000000000000000000"
                  className="w-full h-11 px-3 border border-[#DDDDDD] rounded text-sm"
                  {...register('store.bank_account', {
                    required: 'Store IBAN is required',
                    validate: (value) =>
                      IBAN_REGEX.test(value.replace(/\s+/g, '').toUpperCase()) ||
                      'Please enter a valid TR IBAN (26 characters starting with TR)',
                  })}
                />
                {errors.store?.bank_account && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.store.bank_account.message}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Submit Butonu (Gönderim sırasında disabled + spinner) */}
          <button
            type="submit"
            disabled={isSubmitting || loadingRoles}
            className="w-full h-11 bg-[#23A6F0] hover:bg-[#1b93d8] disabled:opacity-60 text-white text-sm font-bold rounded flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {isSubmitting && (
              <span
                aria-hidden="true"
                className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"
              />
            )}
            <span>{isSubmitting ? 'Submitting...' : 'Sign Up'}</span>
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#737373]">
          Already have an account?{' '}
          <Link to="/login" className="text-[#23A6F0] font-bold hover:underline">
            Login
          </Link>
        </p>
      </div>
    </section>
  );
};

export default SignUpPage;