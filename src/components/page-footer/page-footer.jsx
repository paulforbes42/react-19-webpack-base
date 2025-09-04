import React, {
  useMemo,
} from 'react';

import dayjs from 'dayjs';

export default function PageFooter() {
  const currentYear = useMemo(() => dayjs().year(), []);

  return (
    <div className="page-footer">
      <em>{currentYear} React 19 Webpack Base. All rights reserved.</em>
    </div>
  );
}