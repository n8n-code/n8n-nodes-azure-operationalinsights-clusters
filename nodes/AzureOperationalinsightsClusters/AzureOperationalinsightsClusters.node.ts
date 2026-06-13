import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureOperationalinsightsClusters implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Operationalinsights Clusters',
                name: 'N8nDevAzureOperationalinsightsClusters',
                icon: { light: 'file:./azure-operationalinsights-clusters.png', dark: 'file:./azure-operationalinsights-clusters.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure Log Analytics API reference',
                defaults: { name: 'Azure Operationalinsights Clusters' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureOperationalinsightsClustersApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
