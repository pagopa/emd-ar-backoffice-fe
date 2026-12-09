import { EditOutlined as ModifyIcon } from '@mui/icons-material';
import { Box, Paper, Typography } from "@mui/material";

import { ReadonlyField } from './ReadOnlyField';

import { ButtonNaked } from "@pagopa/mui-italia";
import { useTranslation } from 'react-i18next';

interface CredentialsSectionProps {
    title: string;
    clientId: string;
    clientSecret: string;
    grantType: string;
    showEditButton?: boolean;
    onModify?: () => void;
    testId?: string;
}

export const CredentialsSection = ({ title, clientId, clientSecret, grantType, showEditButton, onModify, testId }: CredentialsSectionProps) => {
    const { t } = useTranslation();
    const tid = (suffix: string) => (testId ? `${testId}-${suffix}` : undefined);

    return (
        <Paper elevation={0} sx={{ borderRadius: 2, p: 3, display: 'flex', flexDirection: 'column', gap: '8px' }} data-testid={testId}>
            {showEditButton ?
                <Box
                    display="flex"
                    alignItems="center"
                    justifyContent={"space-between"}
                    gap={0.5}
                    sx={{ color: 'primary.main' }}
                >
                    <Typography variant="h6" data-testid={tid('title')}>{title} </Typography>
                    <ButtonNaked onClick={onModify} color="primary" style={{ display: "flex", gap: 8 }} data-testid={tid('modify-button')}>
                        <ModifyIcon fontSize="small" />
                        <Typography variant="label">{t('commonLabel.modify')}</Typography>
                    </ButtonNaked>
                </Box>
                :
                <Typography variant="h6" data-testid={tid('title')}>{title}</Typography>
            }
            <ReadonlyField label="CLIENT ID" value={clientId} testId={tid('client-id')} />
            <ReadonlyField label="CLIENT SECRET" value={clientSecret} secret testId={tid('client-secret')} />
            <ReadonlyField label="GRANT TYPE" value={grantType} testId={tid('grant-type')} />
        </Paper>
    );
}
