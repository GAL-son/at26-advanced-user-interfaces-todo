import React from 'react';
import { Card, CardContent, Typography, Box, Avatar } from '@mui/material';
import { SvgIconComponent } from '@mui/icons-material';
interface StatsCardProps {
  title: string;
  value: string | number;
  icon: SvgIconComponent;
  color: string;
  bgColor: string;
}

export const StatsCard: React.FC<StatsCardProps> = ({ 
  title, 
  value, 
  icon: Icon, 
  color, 
  bgColor 
}) => {
  return (
    <Card 
      variant="outlined" 
      sx={{ height: '100%' }} 
      aria-label={`${title}: ${value}`}
    >
      <CardContent>
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center'
        }}>
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom fontWeight={500}>
              {title}
            </Typography>
            <Typography variant="h4" fontWeight={700}>
              {value}
            </Typography>
          </Box>
          
          <Avatar 
            sx={{ 
              bgcolor: bgColor, 
              color: color, 
              width: 48, 
              height: 48,
              boxShadow: 1
            }}
          >
            <Icon fontSize="medium" aria-hidden="true" />
          </Avatar>
        </Box>
      </CardContent>
    </Card>
  );
};