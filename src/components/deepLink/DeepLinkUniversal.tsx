import { Add as AddIcon } from '@mui/icons-material';
import { Box, Grid, IconButton, TextField } from '@mui/material';
import { useTranslation } from 'react-i18next';

import { VersioneField } from './VersionField';
import { ButtonNaked } from '@pagopa/mui-italia';
import type { VersionEntry } from '../../types/stepsOnboarding';


interface Props {
    fallBackLink: string;
    versions: VersionEntry[];
    errors: any;
    touched: any;
    onFallBackChange: (val: string) => void;
    onFallBackBlur: () => void;
    onVersionChange: (index: number, field: keyof VersionEntry, val: string) => void;
    onVersionBlur: (index: number, field: keyof VersionEntry) => void
    onAddVersion: () => void;
    onRemoveVersion: (index: number) => void;
}

export function DeepLinkUniversal({
    fallBackLink, versions, errors, touched,
    onFallBackChange, onFallBackBlur,
    onVersionChange, onVersionBlur,
    onAddVersion, onRemoveVersion,
}: Readonly<Props>) {
    const { t } = useTranslation();
    const dl = 'onboarding.step1.deepLink';

    return (
        <Box data-testid="deeplink-universal">
            <TextField
                fullWidth
                required
                label={t(`${dl}.urlRedirect`)}
                placeholder={t(`${dl}.urlRedirectPlaceholder`)}
                value={fallBackLink}
                onChange={(e) => onFallBackChange(e.target.value)}
                onBlur={onFallBackBlur}
                error={Boolean(touched?.fallBackLink && errors?.fallBackLink)}
                helperText={touched?.fallBackLink && errors?.fallBackLink}
                inputProps={{ maxLength: 2048, 'data-testid': 'deeplink-universal-fallback-link' }}
                sx={{ mb: 2 }}
            />

            {versions.map((version, index) => (
                <Grid container spacing={2} alignItems="flex-start" key={index} data-testid={`deeplink-universal-version-${index}`}>
                    <Grid item sx={{ width: 190, flexShrink: 0 }}>
                        <VersioneField
                            showTooltip={index === 0}
                            testId={`deeplink-universal-version-${index}-key`}
                            value={version.versionKey}
                            onChange={(val) => onVersionChange(index, 'versionKey', val)}
                            error={Boolean(errors?.versions?.[index]?.versionKey)}
                            helperText={errors?.versions?.[index]?.versionKey || ' '}
                        />
                    </Grid>
                    <Grid item xs>
                        <TextField
                            fullWidth
                            required
                            label={t(`${dl}.urlRedirect`)}
                            value={version.link}
                            onChange={(e) => onVersionChange(index, 'link', e.target.value)}
                            onBlur={() => onVersionBlur(index, 'link')}
                            error={Boolean(errors?.versions?.[index]?.link)}
                            helperText={errors?.versions?.[index]?.link || ' '}
                            inputProps={{ maxLength: 2048, 'data-testid': `deeplink-universal-version-${index}-link` }}
                        />
                    </Grid>
                    <Grid item xs="auto">
                        <IconButton
                            onClick={() => onRemoveVersion(index)}
                            data-testid={`deeplink-universal-version-${index}-remove`}
                            aria-label={t(`${dl}.removeVersion`)}
                            sx={{ alignContent: 'center' }}
                        >
                            <img src="/icons/delete.svg" alt="" aria-hidden="true" style={{ width: 24, height: 24 }} />
                        </IconButton>
                    </Grid>
                </Grid>
            ))}

            <ButtonNaked
                color="primary"
                startIcon={<AddIcon />}
                onClick={onAddVersion}
                size="small"
                data-testid="deeplink-universal-add-version"
            >
                {t(`${dl}.addVersion`)}
            </ButtonNaked>
        </Box>
    );
}