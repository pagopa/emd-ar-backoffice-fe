import { Box, Button, Link, Typography } from '@mui/material';
import { ErrorOutline as ErrorOutlineIcon } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { CONFIG } from '../config';
import AssistanceDialog from './AssistanceDialog';
import { useState } from 'react';

interface ErrorContentProps {
    arUrl?: string;
}

export default function ErrorContent({ arUrl }: ErrorContentProps = {}) {
    const { t } = useTranslation();
    const [assistanceOpen, setAssistanceOpen] = useState(false);

    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            gap={2}
            p={4}
            height="100%"
            data-testid="error-content"
        >
            <ErrorOutlineIcon color="error" sx={{ fontSize: 48 }} />
            <Typography variant="h6" data-testid="error-content-title">{t('error.title')}</Typography>
            <Typography variant="body2" color="text.secondary" textAlign="center" data-testid="error-content-description">
                {t('error.description')}
            </Typography>
            <Button variant="outlined" onClick={() => window.location.reload()} data-testid="error-content-retry-button">
                {t('commonLabel.retry')}
            </Button>
            {arUrl && <>
                <Link href={arUrl} underline="always" color="primary" variant="body2" data-testid="error-content-back-link">
                    {t('commonLabel.backToArea')}
                </Link>

                {CONFIG.ASSISTANCE_EMAIL && (
                    <Link
                        component="button"
                        data-testid="error-content-assistance-button"
                        underline="always"
                        color="primary"
                        variant="body2"
                        onClick={() => setAssistanceOpen(true)}
                    >
                        {t('error.contactAssistance')}
                    </Link>
                )}
            </>
            }

            <AssistanceDialog
                open={assistanceOpen}
                onClose={() => setAssistanceOpen(false)}
            />
        </Box>
    );
}