import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

interface Props {
    open: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}

export const UnsavedChangesDialog = ({ open, onConfirm, onCancel }: Props) => {
    const { t } = useTranslation();
    
    return (
        <Dialog open={open} onClose={onCancel} data-testid="unsaved-changes-dialog">
            <DialogTitle data-testid="unsaved-changes-dialog-title">{t('unsavedChangesDialog.title')}</DialogTitle>

            <DialogContent>
                <Typography variant="body2" color="text.secondary" data-testid="unsaved-changes-dialog-description">
                    {t('unsavedChangesDialog.description')}
                </Typography>
            </DialogContent>
            <DialogActions style={{ padding: 18 }}>
                <Button autoFocus variant="outlined" onClick={onCancel} data-testid="unsaved-changes-dialog-cancel-button">
                    {t('commonLabel.cancel')}
                </Button>
                <Button variant="contained" onClick={onConfirm} data-testid="unsaved-changes-dialog-confirm-button">
                    {t('unsavedChangesDialog.exitWithoutSaving')}
                </Button>
            </DialogActions>
        </Dialog>
    );
}