import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useLocation } from 'react-router';
import { NAVIGATION } from '@/data/navigation';
import type { AuthUser } from '@/interface';
import { ROLE_LABELS } from '@/lib/roles';
import { SIDEBAR_WIDTH, TINT, TOP_BAR_HEIGHT } from '@/lib/theme';

export const Sidebar = ({ user }: { user: AuthUser }) => {
  const { hash } = useLocation();
  const links = NAVIGATION[user.role];
  const activeId = hash.slice(1) || links[0].sectionId;

  return (
    <Box
      component="aside"
      sx={{
        display: { xs: 'none', lg: 'flex' },
        flexDirection: 'column',
        position: 'sticky',
        top: TOP_BAR_HEIGHT,
        width: SIDEBAR_WIDTH,
        height: `calc(100dvh - ${TOP_BAR_HEIGHT}px)`,
        flexShrink: 0,
        p: 2,
        bgcolor: 'background.paper',
        borderRight: '1px solid',
        borderColor: 'divider',
      }}
    >
      <List component="nav" aria-label="Sections" sx={{ flex: 1 }}>
        {links.map(({ label, sectionId, icon: Icon }) => {
          const isActive = sectionId === activeId;
          return (
            <ListItem key={sectionId} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                component="a"
                href={`#${sectionId}`}
                aria-current={isActive ? 'location' : undefined}
                sx={{
                  py: 0.75,
                  px: 1.25,
                  borderRadius: 1,
                  color: isActive ? 'primary.dark' : 'text.primary',
                  bgcolor: isActive ? TINT.selected : 'transparent',
                }}
              >
                <ListItemIcon sx={{ minWidth: 32, color: 'inherit' }}>
                  <Icon fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  primary={label}
                  slotProps={{ primary: { variant: 'body2', sx: { fontWeight: 500 } } }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
        <Avatar sx={{ width: 34, height: 34, fontSize: '0.875rem', bgcolor: 'primary.dark' }}>
          {user.email[0].toUpperCase()}
        </Avatar>
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="body2" noWrap sx={{ fontWeight: 600 }}>
            {ROLE_LABELS[user.role]}
          </Typography>
          <Typography variant="caption" color="textSecondary" noWrap component="p">
            {user.email}
          </Typography>
        </Box>
      </Stack>
    </Box>
  );
};
