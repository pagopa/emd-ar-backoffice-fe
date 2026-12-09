import React, { useState } from 'react';

import { Box } from '@mui/material';

import PagoPaFooter from './PagoPaFooter';
import PagoPaHeader from './PagoPaHeader';
import SideMenu from './SideMenu/SideMenu';

type Props = {
    children?: React.ReactNode;
    showSidebar?: boolean;
};


const Layout = ({ children, showSidebar = false }: Props) => {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    return (
        <Box
            display="grid"
            gridTemplateColumns="1fr"
            gridTemplateRows="auto 1fr auto"
            gridTemplateAreas={`"header" "body" "footer"`}
            minHeight="100vh"
            data-testid="layout"
        >
            <Box gridArea="header" data-testid="layout-header">
                <PagoPaHeader />
            </Box>
            <Box
                gridArea="body"
                data-testid="layout-body"
                display="grid"
                gridTemplateColumns={
                    showSidebar
                        ? sidebarCollapsed
                            ? '64px 1fr'      
                            : 'minmax(300px, 2fr) 10fr'
                        : '1fr'
                }
                sx={{ transition: 'grid-template-columns 0.2s ease' }}
            >
                {showSidebar && (
                    <Box gridColumn="auto" sx={{ backgroundColor: 'background.paper', height: '100%' }} data-testid="layout-sidebar">
                        <SideMenu
                            collapsed={sidebarCollapsed}
                            onToggleCollapse={() => setSidebarCollapsed(prev => !prev)}
                        />
                    </Box>
                )}
                <Box
                    gridColumn="auto"
                    data-testid="layout-content"
                    sx={{ backgroundColor: '#F5F5F5' }}
                    display="grid"
                    justifyContent="center"
                    gridTemplateColumns="1fr"
                >
                    {children}
                </Box>
            </Box>
            <Box gridArea="footer" data-testid="layout-footer">
                <PagoPaFooter />
            </Box>
        </Box>
    );
};
export default Layout;