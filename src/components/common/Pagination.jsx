/**
 * Professional pagination control using Material-UI
 */

import { Box, Pagination as MuiPagination, Typography, Stack } from "@mui/material";

export default function Pagination({ page, pageSize, total, onPageChange, showInfo = true }) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  if (totalPages <= 1) {
    return null;
  }

  return (
    <Box sx={{ 
      display: 'flex', 
      justifyContent: 'space-between',
      alignItems: 'center',
      py: 2,
      flexWrap: 'wrap',
      gap: 2
    }}>
      {showInfo && total > 0 && (
        <Typography variant="body2" color="text.secondary">
          Showing {start} to {end} of {total} entries
        </Typography>
      )}
      
      <Stack direction="row" spacing={2} alignItems="center">
        <MuiPagination 
          count={totalPages} 
          page={page}
          onChange={(e, value) => onPageChange(value)}
          color="primary"
          shape="rounded"
          siblingCount={1}
          boundaryCount={1}
          size="medium"
          sx={{
            '& .MuiPaginationItem-root': {
              borderRadius: 2,
              transition: 'all 0.2s',
              '&.Mui-selected': {
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                color: 'white',
                '&:hover': {
                  background: 'linear-gradient(135deg, #5a6fd6, #6a4292)',
                }
              },
              '&:hover': {
                bgcolor: 'rgba(102, 126, 234, 0.08)',
              }
            }
          }}
        />
        
        <Typography variant="body2" color="text.secondary" sx={{ minWidth: '80px', textAlign: 'center' }}>
          Page {page} of {totalPages}
        </Typography>
      </Stack>
    </Box>
  );
}