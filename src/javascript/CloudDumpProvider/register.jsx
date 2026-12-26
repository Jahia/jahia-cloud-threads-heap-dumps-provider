import {registry} from '@jahia/ui-extender';
import {CloudDownload} from '@jahia/moonstone';
import React from 'react';
import CloudDumpProviderAdmin from './CloudDumpProvider';

export default () => {
    registry.add('adminRoute', 'cloudDump', {
        targets: ['administration-server-systemHealth:99'],
        requiredPermission: 'heapDumpsAdmin',
        isSelectable: true,
        icon: <CloudDownload/>,
        label: 'jahia-cloud-threads-heap-dumps-provider:label.main_menu_entry',
        render: () => React.createElement(CloudDumpProviderAdmin)
    });
};
