import { useEffect, useRef, useState } from 'react';

import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { zodResolver } from '@hookform/resolvers/zod';
import { useLocation, useNavigate } from 'react-router-dom';

import {
    AuthClose,
    AuthEmail,
    AuthSurname,
    AuthName,
    AuthPassword,
    Logo,
} from '../../icons';
import { useRegisterMutation, useLoginMutation } from '../../api/appBackend/auth';
import { Button, UserFriendlyNotice } from '../../shared';
import {
    RegisterUserData,
    LoginUserData,
    registerSchema,
    loginSchema,
} from '../../schemes';
import styles from './AuthModal.module.scss';

export const AuthModal = () => {
    const [isRegister, setIsRegister] = useState(false);
    const dialogRef = useRef<HTMLDialogElement>(null);

    const { t } = useTranslation(['interface']);
    const { t: tError } = useTranslation(['errors']);
    const location = useLocation();
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterUserData | LoginUserData>({
        resolver: zodResolver(isRegister ? registerSchema : loginSchema),
    });

    const [registerUser, { isLoading: isRegisterLoading }] =
        useRegisterMutation();
    const [loginUser, { isLoading: isLoginLoading }] = useLoginMutation();

    const backgroundLocation = (location.state as any)?.backgroundLocation;

    useEffect(() => {
        dialogRef.current?.showModal();
    }, []);

    const closeModal = () => {
        dialogRef.current?.close();
        navigate(backgroundLocation?.pathname || '/', { replace: true });
    };

    const onSubmit = async (data: RegisterUserData | LoginUserData) => {
        try {
            isRegister
                ? await registerUser(data as RegisterUserData).unwrap()
                : await loginUser({
                      email: data.email,
                      password: data.password,
                  }).unwrap();

            closeModal();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <dialog ref={dialogRef} className={styles.auth}>
            <button className={styles.auth__close} onClick={closeModal}>
                <AuthClose width={18.41} height={18.41} />
            </button>

            <Logo className={styles.auth__logo} />

            {isRegister && (
                <h2 className={styles.auth__title}>{t('auth.registration')}</h2>
            )}

            <form
                className={styles.auth__form}
                onSubmit={handleSubmit(onSubmit)}
            >
                <div
                    className={`${styles.auth__inputWrapper} ${
                        errors.email ? styles.error : ''
                    }`}
                >
                    <AuthEmail className={styles.auth__icon} />
                    <input
                        type="email"
                        {...register('email')}
                        placeholder={t('auth.email')}
                        className={styles.auth__input}
                    />
                </div>
                {isRegister && (
                    <>
                        <div
                            className={`${styles.auth__inputWrapper} ${
                                errors ? styles.error : ''
                            }`}
                        >
                            <AuthName className={styles.auth__icon} />
                            <input
                                type="text"
                                {...register('name')}
                                placeholder={t('auth.firstName')}
                                className={styles.auth__input}
                            />
                        </div>

                        <div
                            className={`${styles.auth__inputWrapper} ${
                                errors ? styles.error : ''
                            }`}
                        >
                            <AuthSurname className={styles.auth__icon} />
                            <input
                                type="text"
                                {...register('surname')}
                                placeholder={t('auth.surname')}
                                className={styles.auth__input}
                            />
                        </div>
                    </>
                )}

                <div
                    className={`${styles.auth__inputWrapper} ${
                        errors.password ? styles.error : ''
                    }`}
                >
                    <AuthPassword className={styles.auth__icon} />
                    <input
                        type="password"
                        {...register('password')}
                        placeholder={t('auth.password')}
                        className={styles.auth__input}
                    />
                </div>

                {isRegister && (
                    <div
                        className={`${styles.auth__inputWrapper} ${
                            errors ? styles.error : ''
                        }`}
                    >
                        <AuthPassword className={styles.auth__icon} />
                        <input
                            type="password"
                            {...register('confirmPassword')}
                            placeholder={t('auth.confirmPassword')}
                            className={styles.auth__input}
                        />
                    </div>
                )}

                {Object.values(errors).length > 0 && (
                    <div>
                        {Object.values(errors).map((error) => (
                            <UserFriendlyNotice
                                key={error.message}
                                errorType="input"
                                message={tError(error.message ?? '')}
                            />
                        ))}
                    </div>
                )}

                <Button
                    type="submit"
                    text={
                        isRegister ? t('auth.createAccount') : t('auth.login')
                    }
                    disabled={isRegisterLoading || isLoginLoading}
                    dopClassName="auth__submit"
                />
            </form>

            <Button
                type="button"
                onClick={() => setIsRegister(!isRegister)}
                text={
                    isRegister
                        ? t('auth.iHavePassword')
                        : t('auth.registration')
                }
                disabled={isRegisterLoading || isLoginLoading}
                dopClassName="auth__changeForm"
            />
        </dialog>
    );
};
