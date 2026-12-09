import { Box, Divider, Paper, Typography } from '@mui/material';
import { ButtonNaked } from '@pagopa/mui-italia';
import { useTranslation } from 'react-i18next';
import {
    CodeOutlined as UrlIcon,
    EditOutlined as ModifyIcon
} from '@mui/icons-material';
import { sxCapFieldLabel, sxFieldValue } from '../../../theme/typography';


interface AdditionalParamsSectionProps {
    bodyParams?: Record<string, string>;
    pathParams?: Record<string, string>;
    onModify: () => void;
}


const AdditionalParamsSection = ({ bodyParams, pathParams, onModify }: AdditionalParamsSectionProps) => {
    const { t } = useTranslation();

    return (
        <Paper elevation={0} sx={{ borderRadius: 2, p: 3, display: 'flex', flexDirection: 'column', gap: 2 }} data-testid="credentials-additional-params-section">
            <Box display="flex" alignItems="center" justifyContent="space-between" gap={0.5}>
                <Typography variant="h6" data-testid="credentials-additional-params-title">{t('credentials.additionalParams.title')}</Typography>
                <ButtonNaked onClick={() => { onModify(); }} color="primary" style={{ display: 'flex', gap: 8 }} data-testid="credentials-additional-params-modify-button">
                    <ModifyIcon fontSize="small" />
                    <Typography variant="label">{t('commonLabel.modify')}</Typography>
                </ButtonNaked>
            </Box>

            <Box display="flex" gap={3}>
                {/* BODY parameters */}
                <Box flex={1} display="flex" flexDirection="column" gap={1.5} data-testid="credentials-additional-params-body">
                    <Box display="flex" alignItems="center" gap={1}>
                        <img src="/icons/integration_instructions.svg" alt="" aria-hidden="true" style={{ width: 24, height: 24 }} />
                        <Typography sx={{ ...sxCapFieldLabel, color: 'text.secondary' }}>
                            {t('credentials.additionalParams.bodyParams')}
                        </Typography>
                    </Box>
                    {Object.entries(bodyParams ?? {}).map(([key, val], index) => (
                        <Box key={key} display="flex" flexDirection="column" gap={0.5} data-testid={`credentials-additional-params-body-param-${key}`}>
                            {index !== 0 && <Divider sx={{ mb: 0.5 }} />}  {/* ← margine sotto il divider */}
                            <Typography sx={{ ...sxCapFieldLabel, color: 'text.secondary' }} data-testid={`credentials-additional-params-body-param-${key}-name`}>{key}</Typography>
                            <Typography sx={sxFieldValue} data-testid={`credentials-additional-params-body-param-${key}-value`}>{val}</Typography>
                        </Box>
                    ))}
                </Box>

                {/* URL parameters */}
                <Box flex={1} display="flex" flexDirection="column" gap={1.5} data-testid="credentials-additional-params-url">
                    <Box display="flex" alignItems="center" gap={1}>
                        <UrlIcon style={{ color: '#BBC2D6', width: 24, height: 24 }} />
                        <Typography sx={{ ...sxCapFieldLabel, color: 'text.secondary' }}>
                            {t('credentials.additionalParams.urlParams')}
                        </Typography>
                    </Box>
                    {Object.entries(pathParams ?? {}).map(([key, val], index) => (
                        <Box key={key} display="flex" flexDirection="column" gap={0.5} data-testid={`credentials-additional-params-url-param-${key}`}>
                            {index !== 0 && <Divider sx={{ mb: 0.5 }} />}
                            <Typography sx={{ ...sxCapFieldLabel, color: 'text.secondary' }} data-testid={`credentials-additional-params-url-param-${key}-name`}>{key}</Typography>
                            <Typography sx={sxFieldValue} data-testid={`credentials-additional-params-url-param-${key}-value`}>{val}</Typography>
                        </Box>
                    ))}
                </Box>
            </Box>
        </Paper>
    );
};

export default AdditionalParamsSection;