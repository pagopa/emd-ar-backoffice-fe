import { Box, Paper, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { getPagoPACredentials, getTppCredentials, getTppProfile } from '../../api/tpp';
import ROUTES from '../../routes';
import { CredentialsSection } from './components/CredentialsSection';
import { ReadonlyField } from './components/ReadOnlyField';

import CredentialsSkeleton from './components/CredentialsSkeleton';
import AdditionalParamsSection from './components/AdditionalParamsSection';
import ErrorContent from '../../components/ErrorContent';
import { useSafeFetch } from '../../hook/useSafeFetch';
import { useAppSelector } from '../../redux/hook';
import { selectSessionError } from '../../redux/slices/sessionSlice';

const KNOWN_TOKEN_KEYS = new Set(['client_id', 'client_secret', 'grant_type']);

const extractTppFields = (body: Record<string, string> = {}) => ({
    tppClientId: body.client_id ?? '',
    tppClientSecret: body.client_secret ?? '',
    tppGrantType: body.grant_type ?? '',
    extraBodyParams: Object.fromEntries(
        Object.entries(body).filter(([k]) => !KNOWN_TOKEN_KEYS.has(k))
    ) as Record<string, string>,
});

const Credentials = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { data, loading, fetchError } = useSafeFetch(() =>
        Promise.all([getPagoPACredentials(), getTppCredentials(), getTppProfile()])
    );

    const sessionError = useAppSelector(selectSessionError);

    if (loading) return <CredentialsSkeleton />;
    if (sessionError) return null;
    if (fetchError) return <ErrorContent />;

    const onModify = () => {
        void navigate(ROUTES.CREDENTIALS_MODIFY, { replace: true });
    };

    const [pagoPaCredentials, tppCredentials, tppInfo] = data ?? [undefined, undefined, null];
    const tppId = tppInfo?.tppId ?? '';

    const { tppClientId, tppClientSecret, tppGrantType, extraBodyParams } =
        extractTppFields(tppCredentials?.bodyAdditionalProperties);

    return (
        <Box display="flex" sx={{ padding: 3, gap: 3 }} flexDirection="column" data-testid="credentials-page">

            {/* Header */}
            <Box display="flex" flexDirection="column" gap="16px">
                <Typography variant="h4" data-testid="credentials-title">{t('credentials.title')}</Typography>
                <Typography variant="subtitle2" data-testid="credentials-subtitle">
                    {t('credentials.subtitle')}
                </Typography>
            </Box>

            {/* Credentials PagoPA */}
            {pagoPaCredentials && (
                <CredentialsSection
                    title={t('credentials.pagopa')}
                    testId="credentials-pagopa"
                    clientId={pagoPaCredentials.clientId}
                    clientSecret={pagoPaCredentials.clientSecret}
                    grantType={pagoPaCredentials.grantType}
                />
            )}

            {/* TPP ID */}
            {tppId && (
                <Paper elevation={0} sx={{ borderRadius: 2, p: 3, display: 'flex', flexDirection: 'column', gap: 2 }} data-testid="credentials-tpp-id-section">
                    <Typography variant="h6">TPP ID</Typography>
                    <ReadonlyField label="" value={tppId} testId="credentials-tpp-id" />
                </Paper>
            )}

            {/* Credentials TPP */}
            {tppCredentials && (
                <CredentialsSection
                    title={t('credentials.tpp')}
                    testId="credentials-tpp"
                    clientId={tppClientId}
                    clientSecret={tppClientSecret}
                    grantType={tppGrantType}
                    showEditButton
                    onModify={() => onModify()}
                />
            )}

            {/* Additional parameters */}
            <AdditionalParamsSection
                bodyParams={extraBodyParams}
                pathParams={tppCredentials?.pathAdditionalProperties}
                onModify={onModify}
            />

        </Box>
    );
};

export default Credentials;
