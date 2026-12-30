import type { ReactNode } from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { TINT } from '@/lib/theme';
import { COLUMNS, PINNED_LEFT, PINNED_RIGHT, TABLE_WIDTH } from './columns';

const getPinnedStyle = (index: number) => {
  // Header cells sit above the pinned body cells.
  if (index === 0) return { ...PINNED_LEFT, zIndex: 3 };
  if (index === COLUMNS.length - 1) return { ...PINNED_RIGHT, zIndex: 3 };
  return {};
};

/** The scroll area, column widths and header. The real rows and the loading rows share it. */
export const TableFrame = ({ children }: { children: ReactNode }) => {
  return (
    <TableContainer
      sx={{
        maxHeight: 640,
        scrollbarWidth: 'thin',
        borderTop: '1px solid',
        borderColor: 'divider',
        containerType: 'inline-size',
      }}
    >
      <Table
        stickyHeader
        size="small"
        aria-label="All shipments"
        sx={{
          tableLayout: 'fixed',
          width: '100%',
          minWidth: TABLE_WIDTH,
          // Column lines, only for the main rows and not for the expanded details.
          '& > thead th:not(:last-of-type), & > tbody > tr > td:not(:last-of-type)': {
            borderRight: '1px solid',
            borderRightColor: 'divider',
          },
        }}
      >
        <TableHead>
          <TableRow>
            {COLUMNS.map((column, index) => (
              <TableCell
                key={column.label}
                align={'align' in column ? column.align : 'left'}
                sx={{
                  width: column.width,
                  whiteSpace: 'nowrap',
                  ...getPinnedStyle(index),
                  bgcolor: TINT.tableHeader,
                }}
              >
                {column.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>{children}</TableBody>
      </Table>
    </TableContainer>
  );
};
