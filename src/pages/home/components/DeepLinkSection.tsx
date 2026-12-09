import {
    ContentCopy as ContentCopyIcon,
    EditOutlined as ModifyIcon,
} from '@mui/icons-material';
import {
    Box, Divider, IconButton,
    Paper, Tooltip, Typography,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Fragment } from 'react/jsx-runtime';

import type { AgentLink } from '../../../types/tpp';
import { sxFieldLabel, sxFieldValue, sxOsHeader, sxSectionTitle } from '../../../theme/typography';
import { ButtonNaked } from '@pagopa/mui-italia';

interface DeepLinkSectionProps {
    agentLinks: Record<string, AgentLink>;
    onModify?: () => void;
}

const CopyableRow = ({ label, value, copyPayload, testId }: { label: string; value: string; copyPayload: object; testId?: string }) => {
    const { t } = useTranslation();
    const handleCopy = () => void navigator.clipboard.writeText(JSON.stringify(copyPayload, null, 2));
    const tid = (suffix: string) => (testId ? `${testId}-${suffix}` : undefined);

    return (
        <Box display="flex" alignItems="center" justifyContent="space-between" data-testid={testId}>
            <Box display="flex" flexDirection="column" gap={0.25} minWidth={0}>
                {label && (
                    <Typography sx={{ ...sxFieldLabel, color: 'text.secondary' }} data-testid={tid('label')}>
                        {label}
                    </Typography>
                )}
                <Typography sx={{ ...sxFieldValue, wordBreak: 'break-all' }} data-testid={tid('value')}>
                    {value}
                </Typography>
            </Box>
            <Tooltip title={t('home.deepLinkSection.copyPayload')} placement="top" arrow>
                <IconButton size="small" onClick={handleCopy} sx={{ ml: 1, flexShrink: 0 }} data-testid={tid('copy-button')}>
                    <ContentCopyIcon sx={{ fontSize: 16, transform: 'scaleY(-1)' }} />
                </IconButton>
            </Tooltip>
        </Box>
    );
};

const AgentCard = ({ agentName, agentData }: { agentName: string; agentData: AgentLink }) => {
    const { t } = useTranslation();
    const prefix = `home-deeplink-agent-${agentName.toLowerCase()}`;

    return (
        <Paper elevation={0} className="cardsData" sx={{ py: 2 }} data-testid={prefix}>

            {/* OS Header */}
            <Typography sx={{ ...sxOsHeader, color: 'text.secondary' }} data-testid={`${prefix}-name`}>
                {agentName}
            </Typography>

            {/* Fallback link */}
            <Box display="flex" flexDirection="column" gap={0.75}>
                <Typography sx={{ ...sxFieldLabel, color: 'text.secondary' }}>
                    {t('home.deepLinkSection.fallbackLink')}
                </Typography>
                <CopyableRow
                    label=""
                    value={agentData.fallBackLink}
                    testId={`${prefix}-fallback-link`}
                    copyPayload={{
                        agent: agentName,
                        originId: '<origin_id>',
                    }}
                />
            </Box>

            {agentData.versions && Object.keys(agentData.versions).length > 0 && (
                <>
                    <Divider />
                    {/* Versions */}
                    <Box display="flex" flexDirection="column" gap={1}>
                        {Object.entries(agentData.versions).map(([version, details], index) => (
                            <Fragment key={version}>
                                {index !== 0 && <Divider />}
                                <CopyableRow
                                    label={version}
                                    testId={`${prefix}-version-${version}`}
                                    value={details.link}
                                    copyPayload={{
                                        agent: agentName,
                                        originId: '<origin_id>',
                                        linkVersion: version,
                                    }}
                                />
                            </Fragment>
                        ))}
                    </Box>
                </>
            )}
        </Paper>
    );
};

export const DeepLinkSection = ({ agentLinks, onModify }: DeepLinkSectionProps) => {
    const { t } = useTranslation();

    const DEVICE_ORDER = ['ANDROID', 'IOS', 'WEB'];

    const sortedAgentLinks = Object.entries(agentLinks).sort(
        ([a], [b]) => DEVICE_ORDER.indexOf(a) - DEVICE_ORDER.indexOf(b)
    );

    return (
        <Paper elevation={0} sx={{ borderRadius: 2, p: 3, display: 'flex', flexDirection: 'column', gap: 2 }} data-testid="home-deeplink-section">
            <Box display="flex" justifyContent="space-between" alignItems="center">
                <Typography sx={sxSectionTitle} data-testid="home-deeplink-section-title">{t('home.deepLinkSection.title')}</Typography>
                <ButtonNaked onClick={onModify} color="primary" style={{ display: 'flex', gap: 8 }} data-testid="home-deeplink-section-modify-button">
                    <ModifyIcon fontSize="small" />
                    <Typography variant="label">{t('commonLabel.modify')}</Typography>
                </ButtonNaked>
            </Box>

            {sortedAgentLinks.map(([agentName, agentData]) => (
                <AgentCard key={agentName} agentName={agentName} agentData={agentData} />
            ))}
        </Paper>
    );
};
