import { useState } from 'react';

import {
    Add as AddIcon,
    CodeOutlined as UrlIcon,
    VisibilityOffOutlined as EyeOff,
    VisibilityOutlined as EyeOn,
    VpnKeyOutlined as CredentialIcon,
} from '@mui/icons-material';
import {
    Box, Button,
    Grid, IconButton, InputAdornment,
    MenuItem, TextField, Typography,
} from '@mui/material';
import type { FormikProps } from 'formik';
import type { Step2Values } from '../../types/stepsOnboarding';
import { useTranslation } from 'react-i18next';


export default function CredentialsForm({ formik }: Readonly<{ formik: FormikProps<Step2Values> }>) {
    const { values, errors, touched, handleChange, handleBlur, setFieldValue } = formik;
    const [isSecretVisible, setIsSecretVisible] = useState(false);
    const { t } = useTranslation();
    const cr = 'onboarding.step2.credentials';
    const bp = 'onboarding.step2.bodyParams';
    const up = 'onboarding.step2.urlParams';

    // Body params helpers 
    const addBodyParam = () =>
        void setFieldValue('bodyParams', [...values.bodyParams, { name: '', value: '' }]);

    const removeBodyParam = (index: number) =>
        void setFieldValue('bodyParams', values.bodyParams.filter((_, i) => i !== index));

    // URL params helpers
    const addUrlParam = () =>
        void setFieldValue('urlParams', [...values.urlParams, { name: '', value: '' }]);

    const removeUrlParam = (index: number) =>
        void setFieldValue('urlParams', values.urlParams.filter((_, i) => i !== index));

    // Typed error helpers to avoid casting everywhere
    const bodyErrors = (errors.bodyParams ?? []) as Array<{ name?: string; value?: string } | undefined>;
    const bodyTouched = (touched.bodyParams ?? []) as Array<{ name?: boolean; value?: boolean } | undefined>;
    const urlErrors = (errors.urlParams ?? []) as Array<{ name?: string; value?: string } | undefined>;
    const urlTouched = (touched.urlParams ?? []) as Array<{ name?: boolean; value?: boolean } | undefined>;

    return (
        <Box data-testid="credentials-form">
            {/* Access Credentials TPP */}
            <Box className="cardsForm" mb={3} data-testid="credentials-form-access-section">
                <Box display="flex" alignItems="center" gap={1} mb={0.5}>
                    <CredentialIcon fontSize="small" style={{ color: '#BBC2D6' }} />
                    <Typography variant="subtitle1" fontWeight={600}>{t(`${cr}.title`)}</Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" mb={3}>
                    {t(`${cr}.description`)}
                </Typography>

                <Grid container spacing={2}>
                    <Grid item xs={12}>
                        <TextField
                            fullWidth
                            id="clientId"
                            name="clientId"
                            label="Client ID"
                            required
                            inputProps={{ maxLength: 256, autoComplete: 'new-password', 'data-testid': 'credentials-form-client-id' }}
                            value={values.clientId}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={touched.clientId && Boolean(errors.clientId)}
                            helperText={touched.clientId && errors.clientId}
                        />
                    </Grid>

                    <Grid item xs={12}>
                        <TextField
                            fullWidth
                            id="clientSecret"
                            name="clientSecret"
                            label="Client Secret"
                            required
                            type={isSecretVisible ? 'text' : 'password'}
                            inputProps={{ maxLength: 256, autoComplete: 'new-password', 'data-testid': 'credentials-form-client-secret' }}
                            value={values.clientSecret}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={touched.clientSecret && Boolean(errors.clientSecret)}
                            helperText={touched.clientSecret && errors.clientSecret}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            aria-label={isSecretVisible ? t(`${cr}.hideSecret`) : t(`${cr}.showSecret`)}
                                            data-testid="credentials-form-toggle-secret"
                                            onClick={() => setIsSecretVisible((prev) => !prev)}
                                            edge="end"
                                        >
                                            {isSecretVisible ? <EyeOff /> : <EyeOn />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />
                    </Grid>

                    <Grid item xs={12}>
                        <TextField
                            fullWidth
                            select
                            id="grantType"
                            name="grantType"
                            data-testid="credentials-form-grant-type"
                            label="Grant type"
                            value={values.grantType}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            disabled
                        >
                            <MenuItem value="client_credentials">client_credentials</MenuItem>
                        </TextField>
                    </Grid>
                </Grid>
            </Box>


            {/* Additional Parameter (BODY)*/}
            <Box className="cardsForm" mb={3} data-testid="credentials-form-body-params-section">
                <Box mb={2}>
                    <Box display="flex" alignItems="center" gap={1} mb={0.5}>
                        <img src="/icons/integration_instructions.svg" alt="" aria-hidden="true" style={{ width: 24, height: 24 }} />
                        <Typography variant="subtitle1" fontWeight={600}>{t(`${bp}.title`)}</Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary" mb={2}>{t(`${bp}.description`)}</Typography>
                    <Grid container spacing={2}>
                        {values.bodyParams.map((param, index) => (
                            <Grid item xs={12} key={index} data-testid={`credentials-form-body-param-${index}`}>
                                <Box display="flex" gap={2} alignItems="flex-start">
                                    <TextField
                                        size="small"
                                        label={t(`${bp}.name`)}
                                        name={`bodyParams[${index}].name`}
                                        value={param.name}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        error={bodyTouched[index]?.name && Boolean(bodyErrors[index]?.name)}
                                        helperText={bodyTouched[index]?.name && bodyErrors[index]?.name}
                                        sx={{ flex: 1 }}
                                        inputProps={{ maxLength: 256, 'data-testid': `credentials-form-body-param-${index}-name` }}
                                    />
                                    <TextField
                                        size="small"
                                        label={t(`${bp}.value`)}
                                        name={`bodyParams[${index}].value`}
                                        value={param.value}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        error={bodyTouched[index]?.value && Boolean(bodyErrors[index]?.value)}
                                        helperText={bodyTouched[index]?.value && bodyErrors[index]?.value}
                                        sx={{ flex: 2 }}
                                        inputProps={{ maxLength: 512, 'data-testid': `credentials-form-body-param-${index}-value` }}
                                    />
                                    <IconButton aria-label={t(`${bp}.removeParam`)} onClick={() => removeBodyParam(index)}
                                        data-testid={`credentials-form-body-param-${index}-remove`}
                                        sx={{ alignContent: 'center' }}>
                                        <img src="/icons/delete.svg" alt="" aria-hidden="true" style={{ width: 24, height: 24 }} />
                                    </IconButton>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
                <Button startIcon={<AddIcon />} onClick={addBodyParam} size="small" data-testid="credentials-form-add-body-param"
                    sx={{ textTransform: 'none', padding: 0 }}>
                    {t(`${bp}.addParam`)}
                </Button>
            </Box>

            {/* Additional Parameter (URL)*/}
            <Box className="cardsForm" mb={3} data-testid="credentials-form-url-params-section">
                <Box mb={2}>
                    <Box display="flex" alignItems="center" gap={1} mb={0.5}>
                        <UrlIcon fontSize="small" style={{ color: '#BBC2D6' }} />
                        <Typography variant="subtitle1" fontWeight={600}>{t(`${up}.title`)}</Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary" mb={2}>{t(`${up}.description`)}</Typography>
                    <Grid container spacing={2}>
                        {values.urlParams.map((param, index) => (
                            <Grid item xs={12} key={index} data-testid={`credentials-form-url-param-${index}`}>
                                <Box display="flex" gap={2} alignItems="flex-start">
                                    <TextField
                                        size="small"
                                        label={t(`${up}.name`)}
                                        name={`urlParams[${index}].name`}
                                        value={param.name}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        error={urlTouched[index]?.name && Boolean(urlErrors[index]?.name)}
                                        helperText={urlTouched[index]?.name && urlErrors[index]?.name}
                                        sx={{ flex: 1 }}
                                        inputProps={{ 'data-testid': `credentials-form-url-param-${index}-name` }}
                                    />
                                    <TextField
                                        size="small"
                                        label={t(`${up}.value`)}
                                        name={`urlParams[${index}].value`}
                                        value={param.value}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        error={urlTouched[index]?.value && Boolean(urlErrors[index]?.value)}
                                        helperText={urlTouched[index]?.value && urlErrors[index]?.value}
                                        sx={{ flex: 2 }}
                                        inputProps={{ 'data-testid': `credentials-form-url-param-${index}-value` }}
                                    />
                                    <IconButton onClick={() => removeUrlParam(index)} aria-label={t(`${up}.removeParam`)}
                                        data-testid={`credentials-form-url-param-${index}-remove`}
                                        sx={{ alignContent: 'center' }}>
                                        <img src="/icons/delete.svg" alt="" aria-hidden="true" style={{ width: 24, height: 24 }} />
                                    </IconButton>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
                <Button startIcon={<AddIcon />} onClick={addUrlParam} size="small" sx={{ padding: 0 }} data-testid="credentials-form-add-url-param">
                    {t(`${up}.addParam`)}
                </Button>
            </Box>
        </Box>
    );
}